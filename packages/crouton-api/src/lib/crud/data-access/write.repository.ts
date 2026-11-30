import { BadRequestException, NotFoundException } from '@nestjs/common';


import {
  type JsonIncludeEntry,
  resolveValueLabelColumns,
} from '@ghentcdh/crouton-core';

import { DEFAULT_ID_FIELD, PRISMA_NOT_FOUND_CODE } from '../constants';
import {
  childCtx,
  childRepositoryFn,
  parentIdFromRequest,
} from '../custom-repository/child-delegate';
import { isPrismaKnownError } from '../errors/prisma.errors';
import { type Resource } from '../resource/ResourceConfig.schema';
import type { SubResourceConfig } from '../resource/SubResource.schema';
import type { PrismaClientLike, PrismaDelegateLike } from '../types/prisma.types';
import { getDelegate } from '../types/prisma.types';
import { mapPrismaUniqueError } from '../unique-validation';
import type { DataSourceAdapter } from './adapter';
import { normalizeValueLabels } from './middleware/value-label.apply';

/** Extract the top-level relation names from a `JsonIncludeEntry[]` (for payload stripping). */
export const includeRelationNames = (
  include: JsonIncludeEntry[] | undefined,
): Set<string> =>
  new Set(
    (include ?? []).map((e) => {
      if (typeof e === 'string') return e;
      return (e as { relation: string }).relation;
    }),
  );

/** Prisma nested-write keywords that indicate a relation mutation rather than read-only join data. */
const PRISMA_RELATION_WRITE_KEYS = new Set([
  'connect',
  'connectOrCreate',
  'create',
  'createMany',
  'set',
  'disconnect',
  'update',
  'updateMany',
  'upsert',
  'delete',
  'deleteMany',
]);

/** Returns `true` when `value` looks like a Prisma relation write (e.g. `{ connect: { id } }`). */
const isPrismaRelationWrite = (value: unknown): boolean => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  return Object.keys(value).some((k) => PRISMA_RELATION_WRITE_KEYS.has(k));
};

/** Remove sub-resource count columns from a write payload. Module-level so the factory can use it. */
export const stripSubResourceKeys = (
  config: Resource,
  data: unknown,
): unknown => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return data;
  const subKeys = new Set((config.subResources ?? []).map((s) => s.column));
  if (!subKeys.size) return data;
  return Object.fromEntries(
    Object.entries(data as Record<string, unknown>).filter(
      ([k]) => !subKeys.has(k),
    ),
  );
};

const stripNonCreateableChildFields = (
  sub: SubResourceConfig,
  data: unknown,
): unknown => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return data;
  const nonCreateable = new Set<string>(
    (sub.views?.form?.columns ?? [])
      .filter((c) => (c as Record<string, unknown>)['creatable'] === false)
      .map((c) => c.id),
  );
  if (!nonCreateable.size) return data;
  return Object.fromEntries(
    Object.entries(data as Record<string, unknown>).filter(
      ([k]) => !nonCreateable.has(k),
    ),
  );
};

/**
 * Handles all write operations for a resource — create, update, patch, delete, and child mutations.
 *
 * Resource-level `beforeWrite`/`afterWrite` hooks are NOT applied here for the core operations
 * (create, update, patch, delete) — they are applied by the factory wrapper so Prisma and custom
 * adapters share the same hook path. Sub-resource hooks are still applied inline.
 *
 * Prisma `P2025` (record not found) errors are mapped to `NotFoundException`.
 */
export class WriteRepository<T = unknown> {
  private get prisma(): PrismaClientLike {
    return this.adapter.client as PrismaClientLike;
  }

  constructor(
    private readonly prismaModel: PrismaDelegateLike,
    private readonly adapter: DataSourceAdapter,
    private readonly config: Resource,
  ) {}

  private toId(id: string | number): string | number {
    return (this.config.idType ?? 'string') === 'number' ? +id : String(id);
  }

  private testIfFoundOrThrow(error: unknown, id: string | number) {
    if (isPrismaKnownError(error) && error.code === PRISMA_NOT_FOUND_CODE) {
      throw new NotFoundException(
        `${this.config.name} with id ${id} not found`,
      );
    }
  }

  /**
   * The parent a *child* write is scoped to, for the hook context.
   *
   * A sub-resource is served by the parent's controller, so its parent id arrives
   * as the parent's own `:id` — hence `param: 'id'`. A resource that declares
   * `parent` names its own param and goes through the custom adapter instead.
   */
  private parentHookContext(parentId: string | number) {
    return {
      route: this.config.route,
      param: 'id',
      id: this.toId(parentId),
    };
  }

  /**
   * Create a record. The data has already been stripped of sub-resource keys,
   * normalized, and run through `beforeWrite` by the factory wrapper.
   */
  async create(data: unknown, _request?: unknown): Promise<T> {
    try {
      return (await this.prismaModel.create({ data })) as T;
    } catch (e: unknown) {
      throw mapPrismaUniqueError(e, this.config) ?? e;
    }
  }

  /**
   * Update a record. The data has already been stripped, normalized, and hooked
   * by the factory wrapper.
   */
  async update(id: number | string, data: unknown, _request?: unknown): Promise<T> {
    const idField = this.config.idField ?? 'id';
    try {
      return (await this.prismaModel.update({
        where: { [idField]: this.toId(id) },
        data,
      })) as T;
    } catch (e: unknown) {
      this.testIfFoundOrThrow(e, id);
      const uniqueError = mapPrismaUniqueError(e, this.config);
      if (uniqueError) throw uniqueError;
      throw e;
    }
  }

  /**
   * Partial-update a record. Same contract as `update`.
   */
  async patch(id: number | string, data: unknown, _request?: unknown): Promise<T> {
    return this.update(id, data, _request);
  }

  async delete(id: number | string, _request?: unknown): Promise<T> {
    const idField = this.config.idField ?? 'id';
    try {
      return (await this.prismaModel.delete({
        where: { [idField]: this.toId(id) },
      })) as T;
    } catch (e: unknown) {
      this.testIfFoundOrThrow(e, id);
      const uniqueError = mapPrismaUniqueError(e, this.config);
      if (uniqueError) throw uniqueError;
      throw e;
    }
  }

  /**
   * Write to a **custom** sub-resource by delegating to the child's own
   * repository.
   *
   * The child has no Prisma model, so `prisma[childModel]` is not an option.
   * Value-label normalisation and the child's `beforeWrite`/`afterWrite` hooks
   * still apply, so a custom child behaves like a Prisma one from the caller's
   * point of view.
   */
  private async delegateChildWrite(
    sub: SubResourceConfig,
    op: 'create' | 'update' | 'patch' | 'delete',
    parentId: string | number | undefined,
    childId: string | number | undefined,
    data: unknown,
    request?: unknown,
  ): Promise<unknown> {
    if (parentId === undefined) {
      throw new BadRequestException(
        `Sub-resource "${sub.childRoute}" of "${this.config.name}" requires a parent id.`,
      );
    }

    const fn = childRepositoryFn(sub, op, this.config.name);
    const id =
      childId === undefined
        ? undefined
        : (sub.idType ?? 'string') === 'number'
          ? +childId
          : String(childId);

    const ctx = childCtx({
      parentConfig: this.config,
      prisma: this.prisma,
      op,
      parentId: this.toId(parentId),
      id,
      request,
    });

    // On delete there is no payload, but beforeWrite still runs so it can block the delete (#582).
    const normalized =
      op === 'delete'
        ? undefined
        : normalizeValueLabels(
            op === 'create' ? stripNonCreateableChildFields(sub, data) : data,
            resolveValueLabelColumns(sub.columns),
          );
    const payload = sub.hooks?.beforeWrite
      ? await sub.hooks.beforeWrite(normalized, {
          dataSource: this.adapter,
          prisma: this.prisma,
          op,
          ...(id !== undefined && { id }),
          request,
          parent: ctx.parent,
        })
      : normalized;

    const result =
      op === 'create'
        ? await fn(this.toId(parentId), payload, ctx)
        : op === 'delete'
          ? await fn(this.toId(parentId), id, ctx)
          : await fn(this.toId(parentId), id, payload, ctx);

    return sub.hooks?.afterWrite
      ? sub.hooks.afterWrite(result, {
          dataSource: this.adapter,
          prisma: this.prisma,
          op: op === 'patch' ? 'patch' : op,
          ...(id !== undefined && { id }),
          request,
        })
      : result;
  }

  /**
   * Create a child record and attach it to the parent via the configured foreign key.
   * Fields marked `creatable: false` in the form view are stripped before writing.
   */
  async createChild(
    parentId: string | number,
    sub: SubResourceConfig,
    data: unknown,
    request?: unknown,
  ): Promise<unknown> {
    if (sub.childKind === 'custom') {
      return this.delegateChildWrite(
        sub,
        'create',
        parentId,
        undefined,
        data,
        request,
      );
    }

    if (sub.relationType === 'manyToMany') {
      const idField = sub.idField ?? 'id';
      const raw = data as Record<string, unknown>;
      const rawValue = raw?.['value'] ?? raw;
      const childId =
        rawValue && typeof rawValue === 'object' ? (rawValue as Record<string, unknown>)[idField] : rawValue;
      if (childId == null)
        throw new Error('Missing child id for manyToMany connect');
      const coercedId =
        (sub.idType ?? 'string') === 'number' ? +childId : String(childId);
      return this.prismaModel.update({
        where: { [this.config.idField ?? 'id']: this.toId(parentId) },
        data: {
          [sub.relation ?? sub.column]: { connect: { [idField]: coercedId } },
        },
      });
    }

    const childModel = getDelegate(this.prisma, sub.childModel);
    if (!childModel)
      throw new Error(`Prisma model "${sub.childModel}" not found`);

    const stripped = stripNonCreateableChildFields(sub, data);
    const normalized = normalizeValueLabels(
      stripped,
      resolveValueLabelColumns(sub.columns),
    ) as object;
    const payload = { ...normalized, [sub.foreignKey]: this.toId(parentId) };
    const prepared = sub.hooks?.beforeWrite
      ? await sub.hooks.beforeWrite(payload, {
          dataSource: this.adapter,
          prisma: this.prisma,
          op: 'create',
          request,
          parent: this.parentHookContext(parentId),
        })
      : payload;

    const includeKeys = includeRelationNames(sub.childInclude);
    const preparedEntries = prepared as Record<string, unknown>;
    const prismaData = {
      ...Object.fromEntries(
        Object.entries(preparedEntries).filter(
          ([k, v]) => !includeKeys.has(k) || isPrismaRelationWrite(v),
        ),
      ),
      [sub.foreignKey]: this.toId(parentId),
    };
    const result = await childModel.create({ data: prismaData });
    return sub.hooks?.afterWrite
      ? sub.hooks.afterWrite(result, {
          dataSource: this.adapter,
          prisma: this.prisma,
          op: 'create',
          request,
        })
      : result;
  }

  /**
   * Update a child record. Relation include-keys are stripped from the payload so Prisma doesn't
   * receive non-scalar fields.
   * @throws {NotFoundException} When the child record does not exist (Prisma P2025).
   */
  async updateChild(
    sub: SubResourceConfig,
    childId: string | number,
    data: unknown,
    request?: unknown,
  ): Promise<unknown> {
    if (sub.childKind === 'custom') {
      return this.delegateChildWrite(
        sub,
        'update',
        parentIdFromRequest(request),
        childId,
        data,
        request,
      );
    }

    const childModel = getDelegate(this.prisma, sub.childModel);
    if (!childModel)
      throw new Error(`Prisma model "${sub.childModel}" not found`);

    const id =
      (sub.idType ?? 'string') === 'number' ? +childId : String(childId);
    const normalized = normalizeValueLabels(
      data,
      resolveValueLabelColumns(sub.columns),
    );
    const afterHook = sub.hooks?.beforeWrite
      ? await sub.hooks.beforeWrite(normalized, {
          dataSource: this.adapter,
          prisma: this.prisma,
          op: 'update',
          id,
          request,
          parent: this.parentHookContext(parentIdFromRequest(request) ?? id),
        })
      : normalized;

    const includeKeys = includeRelationNames(sub.childInclude);
    const prepared = Object.fromEntries(
      Object.entries(afterHook as Record<string, unknown>).filter(
        ([k, v]) => !includeKeys.has(k) || isPrismaRelationWrite(v),
      ),
    );
    // Scope by the parent FK (like findOneChild/deleteChild) so a child of
    // parent B cannot be updated through parent A's route.
    const parentId = parentIdFromRequest(request);
    const where: Record<string, unknown> = { [sub.idField ?? DEFAULT_ID_FIELD]: id };
    if (parentId !== undefined && sub.relationType !== 'manyToMany')
      where[sub.foreignKey] = this.toId(parentId);
    try {
      const result = await childModel.update({ where, data: prepared });
      return sub.hooks?.afterWrite
        ? sub.hooks.afterWrite(result, {
            dataSource: this.adapter,
            prisma: this.prisma,
            op: 'update',
            id,
            request,
          })
        : result;
    } catch (e: unknown) {
      if (isPrismaKnownError(e) && e.code === PRISMA_NOT_FOUND_CODE)
        throw new NotFoundException(
          `${sub.childRoute} with id ${childId} not found`,
        );
      throw e;
    }
  }

  /**
   * Delete a child record. When `parentId` is supplied the foreign key is included in the `where`
   * clause to prevent cross-parent deletions.
   * @throws {NotFoundException} When no matching record is found.
   */
  async deleteChild(
    sub: SubResourceConfig,
    childId: string | number,
    parentId?: string | number,
    request?: unknown,
  ): Promise<unknown> {
    if (sub.childKind === 'custom') {
      return this.delegateChildWrite(
        sub,
        'delete',
        parentIdFromRequest(request, parentId),
        childId,
        undefined,
        request,
      );
    }

    const id =
      (sub.idType ?? 'string') === 'number' ? +childId : String(childId);
    // beforeWrite gets no payload on delete; it can still throw to block it (#582).
    await sub.hooks?.beforeWrite?.(undefined, {
      dataSource: this.adapter,
      prisma: this.prisma,
      op: 'delete',
      id,
      request,
      ...(parentId !== undefined && {
        parent: this.parentHookContext(parentId),
      }),
    });

    if (sub.relationType === 'manyToMany') {
      const idField = sub.idField ?? 'id';
      return this.prismaModel.update({
        where: { [this.config.idField ?? 'id']: this.toId(parentId ?? '') },
        data: {
          [sub.relation ?? sub.column]: { disconnect: { [idField]: id } },
        },
      });
    }

    const childModel = getDelegate(this.prisma, sub.childModel);
    if (!childModel)
      throw new Error(`Prisma model "${sub.childModel}" not found`);

    const idField = sub.idField ?? 'id';
    const where: Record<string, unknown> = { [idField]: id };
    if (parentId !== undefined) where[sub.foreignKey] = this.toId(parentId);

    try {
      const result = await childModel.deleteMany({ where });
      if (result.count === 0)
        throw new NotFoundException(
          `${sub.childRoute} with id ${childId} not found`,
        );
      return sub.hooks?.afterWrite
        ? sub.hooks.afterWrite(result, {
            dataSource: this.adapter,
            prisma: this.prisma,
            op: 'delete',
            id,
            request,
          })
        : result;
    } catch (e: unknown) {
      if (isPrismaKnownError(e) && e.code === PRISMA_NOT_FOUND_CODE)
        throw new NotFoundException(
          `${sub.childRoute} with id ${childId} not found`,
        );
      throw e;
    }
  }
}
