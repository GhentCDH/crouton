import { BadRequestException, NotFoundException } from '@nestjs/common';

import {
  type JsonColumn,
  type ListRequest,
  type Row,
  allowedIncludes,
  buildChildSortClause,
  buildSort,
  extractFindAllFilter,
  offsetOf,
  parseFilterString,
  resolveIncludeToRelationField,
  resolveLayoutVisibility,
  resolveValueLabelColumns,
} from '@ghentcdh/crouton-core';


import {
  childCtx,
  childRepositoryFn,
} from '../custom-repository/child-delegate';
import { type Resource } from '../resource/ResourceConfig.schema';
import { type SubResourceConfig } from '../resource/SubResource.schema';
import type { ResourceConfigRegistry } from '../resource-config.registry';
import { type PrismaClientLike, type PrismaDelegateLike, getDelegate } from '../types/prisma.types';
import type { CroutonRequest } from '../types/request.types';
import type { DataSourceAdapter } from './adapter';
import { applyAfterFindAll, applyBeforeFindAll } from './middleware/hooks';
import { loadRelationsIntoRow, loadRelationsIntoRows } from './middleware/relation-loader';
import { applyValueLabelColumns } from './middleware/value-label.apply';
import { type FilterFieldTypes, buildFilterWhere, buildNestedPath, filterFieldTypes } from './query/filter';
import { orderableChildSort } from './query/sort';
import {
  buildFindOneIncludes,
  buildIncludeClause,
  mergeCalculatedColumnsForRows,
} from './query/sql.helpers'; // Re-exported for backwards compatibility

type FieldAllowlistSource = {
  filterAllowlist?: string[];
  idField?: string;
  columns?: { id: string }[];
  calculatedColumns?: { id: string }[];
};

/**
 * Fields a client may filter on: `operations.findAll.filter` when set,
 * else every declared column (+ calculated columns). Model fields that are not
 * declared as a column (e.g. a password hash) are not queryable by clients.
 *
 * `undefined` = no columns declared at all → nothing to derive from, allow all.
 */
export const queryableFields = (config: FieldAllowlistSource): string[] | undefined =>
  config.filterAllowlist?.length ? config.filterAllowlist : declaredFields(config);

/** Declared + calculated column ids; `undefined` when the resource declares none. */
export const declaredFields = (config: FieldAllowlistSource): string[] | undefined => {
  const ids = [...(config.columns ?? []), ...(config.calculatedColumns ?? [])].map((c) => c.id);
  // ponytail: a resource without columns stays open; it has no table to filter anyway.
  return ids.length ? ids : undefined;
};

/**
 * Reject client filters on fields outside {@link queryableFields}.
 * Relation paths (`author.name`) must be listed in full in `operations.findAll.filter`.
 *
 * Run it on the client's params *before* `beforeFindAll`: filters the hook adds
 * (e.g. `userEmail:<me>:equals`, `trip.familyId:<ids>:in`) are trusted (#585).
 */
export const assertFiltersAllowed = (
  filter: string[] | undefined,
  config: FieldAllowlistSource,
): void => {
  const allowlist = queryableFields(config);
  if (!filter?.length || !allowlist) return;
  const forbidden = filter
    .map(parseFilterString)
    .filter((p): p is NonNullable<ReturnType<typeof parseFilterString>> => p != null)
    // A json-path filter (`period->from`) is allowed when its column is.
    .filter((p) => p.field !== config.idField && !allowlist.includes(p.field.split('->')[0]));
  if (forbidden.length) {
    throw new BadRequestException(
      `Filter field not allowed: ${forbidden.map((p) => p.field).join(', ')}`,
    );
  }
};

// ReadRepository is created per request in the adapter path; cache per config.
const FIELD_TYPES = new WeakMap<object, FilterFieldTypes>();

/**
 * Handles all read operations for a resource — list, count, detail, and sub-resource queries.
 * Pure data access: hooks and valueLabel decoration are applied by the factory wrapper.
 *
 * Constructed by `createCrudRepository`; instantiate directly only in tests.
 *
 * @param prismaModel - The Prisma delegate for the resource's model (e.g. `prisma.text`).
 * @param adapter - The datasource adapter; `adapter.client` is the raw PrismaClient.
 * @param config - Resource config including model name, idType, hooks, and sub-resources.
 * @param listSelect - Prisma `select` clause for list queries, derived from the `findAll` schema. `undefined` = select all.
 * @param oneSelect - Prisma `select` clause for detail queries. Falls back to `listSelect` when absent.
 */
export class ReadRepository<T = unknown> {
  private get prisma(): PrismaClientLike {
    return this.adapter.client as PrismaClientLike;
  }

  constructor(
    private readonly prismaModel: PrismaDelegateLike,
    private readonly adapter: DataSourceAdapter,
    private readonly config: Resource,
    private readonly listSelect: Record<string, unknown> | undefined,
    private readonly oneSelect: Record<string, unknown> | undefined,
    _configRegistry?: ResourceConfigRegistry,
  ) {}

  /**
   * Physical table name for raw SQL (calculated columns).
   *
   * `table` overrides `model` for a `@@map`-ed Prisma model. Empty for a custom
   * resource, which cannot have calculated columns.
   */
  private get tableName(): string {
    return this.config.table ?? this.config.model ?? '';
  }

  private toId(id: string | number): string | number {
    return (this.config.idType ?? 'string') === 'number' ? +id : String(id);
  }

  /** Field types for filter value coercion — computed once per resource config. */
  private get fieldTypes(): FilterFieldTypes {
    let types = FIELD_TYPES.get(this.config);
    if (!types) {
      types = filterFieldTypes(this.config.definition, this.config.columns);
      FIELD_TYPES.set(this.config, types);
    }
    return types;
  }

  /** Filter → `where`. No allowlist check here: see `assertFiltersAllowed` (#585). */
  private buildWhere(filter: string[] | undefined) {
    if (!filter?.length) return undefined;
    const manyToOneSubs = (this.config.subResources ?? []).filter(
      (s) => s.relationType === 'manyToOne' && s.displayKey,
    );
    const manyToOneCols = (
      this.config.columns ?? []
    ).filter((c) => c.fieldInput?.relationType === 'manyToOne' && c.displayKey);
    const needsRemap = manyToOneSubs.length || manyToOneCols.length;
    const remapped = needsRemap
      ? filter.map((f) => {
          const parsed = parseFilterString(f);
          if (!parsed) return f;
          const sub = manyToOneSubs.find((s) => s.column === parsed.field);
          if (sub?.displayKey) {
            return `${parsed.field}.${sub.displayKey}:${parsed.value}:${parsed.operator}`;
          }
          const col = manyToOneCols.find((c) => c.id === parsed.field);
          if (col?.displayKey) {
            return `${parsed.field}.${col.displayKey}:${parsed.value}:${parsed.operator}`;
          }
          return f;
        })
      : filter;
    return buildFilterWhere(remapped, this.fieldTypes);
  }

  private projection(op: 'findAll' | 'findOne') {
    const select = op === 'findAll' ? this.listSelect : this.oneSelect;
    return select ? { select } : {};
  }

  private safeSort(sort: string | undefined, sortDir: string | undefined) {
    if (!sort) return undefined;
    const root = sort.split('.')[0];
    if (this.listSelect && !(root in this.listSelect)) return undefined;
    // Sorting on an undeclared field leaks its order. Declared columns, not the
    // filter list: `findAll.filter` limits filtering only.
    // ponytail: relation sorts (`author.name`) are checked on the root only.
    const allowed = declaredFields(this.config);
    if (allowed && root !== this.config.idField && !allowed.includes(root)) return undefined;
    return buildSort(sort, sortDir) as Record<string, unknown>;
  }

  /**
   * The parent a *child* read is scoped to, for the hook context.
   *
   * A sub-resource is served by the parent's controller, so its parent id arrives
   * as the parent's own `:id` — hence `param: 'id'`. `undefined` when no parent id
   * was supplied, so a hook is never handed a fabricated one.
   */
  private parentHookContext(parentId: string | number | undefined) {
    if (parentId === undefined || parentId === null || parentId === '') {
      return undefined;
    }
    return {
      route: this.config.route,
      param: 'id',
      id: this.toId(parentId),
    };
  }

  /**
   * Validate `?include=` ids and split into Prisma-native fields and custom-child column ids.
   * Prisma fields go into the `include` clause; custom column ids go to the relation loader.
   */
  private splitRequestedIncludes(requestedColumnIds: string[]): {
    prismaFields: string[];
    customColumnIds: string[];
  } {
    if (!requestedColumnIds.length) return { prismaFields: [], customColumnIds: [] };

    const nested = requestedColumnIds.filter((v) => v.includes('.'));
    if (nested.length) {
      throw new BadRequestException(
        `Nested includes are not supported: ${nested.join(', ')}`,
      );
    }
    const columns = (this.config.columns as JsonColumn[] | undefined) ?? [];
    const allowed = allowedIncludes(
      columns,
      resolveLayoutVisibility(this.config.layout, columns).table,
    );
    const unknown = requestedColumnIds.filter((v) => !allowed.includes(v));
    if (unknown.length) {
      throw new BadRequestException({
        message: `Unknown or forbidden include: ${unknown.join(', ')}`,
        allowed,
      });
    }

    const customSubColumns = new Set(
      (this.config.subResources ?? [])
        .filter((s) => s.childKind === 'custom')
        .map((s) => s.column),
    );

    return {
      prismaFields: requestedColumnIds
        .filter((id) => !customSubColumns.has(id))
        .map((id) => resolveIncludeToRelationField(id, columns)),
      customColumnIds: requestedColumnIds.filter((id) => customSubColumns.has(id)),
    };
  }

  /**
   * Fetch a paginated, sorted, and filtered list of records.
   * Sub-resource counts are merged onto each row; calculated columns are resolved via raw SQL.
   * Resource-level `afterRead` and valueLabel decoration are NOT applied here — the
   * factory wrapper handles them so both Prisma and custom adapters use the same path.
   */
  async findAll(params: ListRequest, request?: unknown): Promise<T[]> {
    const subResources = this.config.subResources ?? [];
    const projection = this.projection('findAll');

    const filterWhere = this.buildWhere(params.filter);
    const searchWhere = this.buildSearchOrWhere(params.q);
    const where =
      filterWhere && searchWhere
        ? { AND: [filterWhere, searchWhere] }
        : (filterWhere ?? searchWhere);
    const query: Record<string, unknown> = {
      where,
      take: params.pageSize,
      skip: offsetOf(params),
      orderBy: this.safeSort(params.sort, params.sortDir),
    };

    // A `kind: "custom"` child is served by its own repository.ts and has no
    // Prisma relation of that name, so it must stay out of every Prisma-shaped
    // clause below — `_count`, `include`, and the configInclude filter alike.
    // Asking for a relation the model does not have fails the whole query.
    const prismaSubResources = subResources.filter(
      (s) => s.childKind !== 'custom',
    );

    const oneToManySubResources = prismaSubResources.filter(
      (s) => s.relationType !== 'manyToOne',
    );

    // The count fills a table cell, so a column the table never renders does not
    // need one. Skipping it keeps `_count` off the query entirely when every
    // relation is hidden.
    const countableSubResources = oneToManySubResources.filter(
      (s) => !s.hiddenInTable,
    );

    // Include manyToOne relations (e.g. author) so they appear in list view.
    const manyToOneIncludes = prismaSubResources
      .filter((s) => s.relationType === 'manyToOne')
      .map((s) => s.relation);
    const flatIncludes = manyToOneIncludes.length
      ? Object.fromEntries(manyToOneIncludes.map((r) => [r, true]))
      : undefined;

    const { prismaFields: dynamicPrismaFields, customColumnIds } = this.splitRequestedIncludes(
      params.include ?? [],
    );

    const allStaticAndDynamic = [
      ...(this.config.findAllInclude ?? []),
      ...dynamicPrismaFields,
    ];
    const configInclude = buildIncludeClause(
      allStaticAndDynamic.length ? allStaticAndDynamic : undefined,
    );
    // Exclude every oneToMany sub-resource from configInclude in findAll: a
    // counted one would have its records overwritten by the count mapping below,
    // and an uncounted one is hidden from the table, so fetching whole child rows
    // per page would be cost for nothing. Deliberately not narrowed to the
    // counted set — that would silently turn a `_count` into a full child fetch
    // the moment a column is hidden.
    // Custom children join this set too: they cannot be Prisma-included at all,
    // so an entry naming one in `config.findAllInclude` has to be dropped rather than
    // passed through to fail the query.
    const countableRelations = new Set([
      ...oneToManySubResources.map((s) => s.relation),
      ...subResources
        .filter((s) => s.childKind === 'custom')
        .map((s) => s.relation),
    ]);
    const filteredConfigInclude = configInclude
      ? Object.fromEntries(
          Object.entries(configInclude).filter(
            ([key]) => !countableRelations.has(key),
          ),
        )
      : undefined;
    const safeConfigInclude =
      filteredConfigInclude && Object.keys(filteredConfigInclude).length
        ? filteredConfigInclude
        : undefined;
    const mergedInclude =
      flatIncludes || safeConfigInclude
        ? { ...flatIncludes, ...safeConfigInclude }
        : undefined;

    const countClause = countableSubResources.length
      ? {
          select: Object.fromEntries(
            countableSubResources.map((s) => [s.relation, true]),
          ),
        }
      : undefined;

    if (projection.select) {
      query.select = {
        ...projection.select,
        ...(countClause && { _count: countClause }),
        ...mergedInclude,
      };
    } else {
      const includeClause = {
        ...(mergedInclude ?? {}),
        ...(countClause ? { _count: countClause } : {}),
      };
      if (Object.keys(includeClause).length) query.include = includeClause;
    }

    const rows = await this.prismaModel.findMany(query);

    const mapped = countableSubResources.length
      ? (rows as Record<string, unknown>[]).map((row) => {
          const { _count, ...rest } = row;
          if (!_count) return rest;
          const counts = Object.fromEntries(
            countableSubResources.map((s) => [
              s.column,
              (_count as Record<string, unknown>)[s.relation] ?? 0,
            ]),
          );
          return { ...rest, ...counts };
        })
      : rows;

    const withCalc = await mergeCalculatedColumnsForRows(
      mapped as Row[],
      this.config.calculatedColumns ?? [],
      this.tableName,
      this.prisma,
      this.config.idField ?? 'id',
      this.adapter.provider,
    );

    // Load custom-child relations for explicit ?include= requests.
    const customRequestedSubs = (this.config.subResources ?? []).filter(
      (s) => s.childKind === 'custom' && customColumnIds.includes(s.column),
    );
    const withRelations = customRequestedSubs.length
      ? await loadRelationsIntoRows(withCalc as Row[], customRequestedSubs, this.config.idField ?? 'id', this.prisma, {
          parentConfig: this.config,
          request,
        })
      : withCalc;

    // Resource-level afterRead + valueLabel decoration is applied by the factory wrapper.
    return withRelations as T[];
  }

  private static searchWhere(
    search: string[] | undefined,
    q: string | undefined,
    provider?: string,
  ): Record<string, unknown> | undefined {
    if (!q || !search?.length) return undefined;
    const filter: Record<string, unknown> = { contains: q };
    if (provider !== 'sqlite') filter.mode = 'insensitive';
    return { OR: search.map((path) => buildNestedPath(path.split('.'), filter)) };
  }

  private buildSearchOrWhere(q: string | undefined): Record<string, unknown> | undefined {
    return ReadRepository.searchWhere(this.config.search, q, this.adapter.provider);
  }

  /** Count records matching the given filter strings and optional free-text search. */
  async count(filter: string[], q?: string): Promise<number> {
    const filterWhere = this.buildWhere(filter);
    const searchWhere = this.buildSearchOrWhere(q);
    const where =
      filterWhere && searchWhere
        ? { AND: [filterWhere, searchWhere] }
        : (filterWhere ?? searchWhere);
    return this.prismaModel.count({ where });
  }

  /**
   * Fetch a single record by id.
   * Sub-resources with `includeRelationInParentFindOne: true` are eagerly loaded (flat).
   * `config.findAllInclude` entries are loaded with full nesting via `buildIncludeClause`.
   * Resource-level `afterRead` decoration is applied by the factory wrapper.
   * @throws {NotFoundException} When no record exists for the given id.
   */
  async findOne(id: number | string, request?: unknown): Promise<T> {
    const projection = this.projection('findOne');
    const idField = this.config.idField ?? 'id';
    const query: Record<string, unknown> = {
      where: { [idField]: this.toId(id) },
      ...projection,
    };

    const rawInclude = (request as CroutonRequest | undefined)?.query?.['include'];
    const requestedIncludes: string[] = rawInclude
      ? (Array.isArray(rawInclude) ? rawInclude : [rawInclude]).flatMap(
          (s: string) =>
            s
              .split(',')
              .map((v) => v.trim())
              .filter(Boolean),
        )
      : [];
    const { prismaFields: dynamicPrismaFields, customColumnIds } = this.splitRequestedIncludes(
      requestedIncludes,
    );

    const allStaticAndDynamic = [
      ...(this.config.findOneInclude ?? this.config.findAllInclude ?? []),
      ...dynamicPrismaFields,
    ];
    const mergedInclude = buildFindOneIncludes(
      this.config.subResources ?? [],
      buildIncludeClause(
        allStaticAndDynamic.length ? allStaticAndDynamic : undefined,
      ),
    );

    if (mergedInclude) {
      if (projection.select) {
        query.select = { ...projection.select, ...mergedInclude };
      } else {
        query.include = mergedInclude;
      }
    }

    const record = await this.prismaModel.findUnique(query);
    if (!record)
      throw new NotFoundException(
        `${this.config.name} with id ${id} not found`,
      );
    const [withCalc] = await mergeCalculatedColumnsForRows(
      [record as Row],
      this.config.calculatedColumns ?? [],
      this.tableName,
      this.prisma,
      this.config.idField ?? 'id',
      this.adapter.provider,
    );

    // Enrich nested sub-resource arrays with their own calculated columns.
    // e.g. text.text_metadata items need metadata's calculatedColumns applied.
    let enriched: unknown = withCalc ?? record;
    for (const sub of this.config.subResources ?? []) {
      if (!sub.calculatedColumns?.length) continue;
      const nested = (enriched as Record<string, unknown>)[sub.relation];
      if (!Array.isArray(nested) || !nested.length) continue;
      const enrichedNested = await mergeCalculatedColumnsForRows(
        nested as Row[],
        sub.calculatedColumns,
        sub.childTable ?? sub.childModel,
        this.prisma,
        sub.idField ?? 'id',
        this.adapter.provider,
      );
      enriched = { ...(enriched as Record<string, unknown>), [sub.relation]: enrichedNested };
    }

    // Load custom-child relations that Prisma native include cannot reach.
    const customSubs = (this.config.subResources ?? []).filter(
      (s) =>
        s.childKind === 'custom' &&
        (s.includeRelationInParentFindOne || customColumnIds.includes(s.column)),
    );
    if (customSubs.length) {
      enriched = await loadRelationsIntoRow(
        enriched as Row,
        customSubs,
        this.config.idField ?? 'id',
        this.prisma,
        { parentConfig: this.config, request },
      );
    }

    // Resource-level afterRead decoration is applied by the factory wrapper.
    return enriched as T;
  }

  /**
   * Fetch a paginated list of child records belonging to the given parent.
   * @param parentId
   * @param parentId
   * @param params
   * @param request
   * @param parentId
   * @param params
   * @param request
   * @param childRoute - Matches the `childRoute` key on a `SubResourceConfig`.
   * @param params
   * @param request
   * @throws {Error} When no matching sub-resource config or Prisma model is found.
   */
  async findAllByParent(
    parentId: string | number,
    childRoute: string,
    rawParams: ListRequest,
    request?: unknown,
  ): Promise<{ data: T[]; count: number }> {
    const sub = (this.config.subResources ?? []).find(
      (s) => s.childRoute === childRoute,
    );
    if (!sub)
      throw new Error(
        `No sub-resource "${childRoute}" on "${this.config.name}"`,
      );

    // Same list hooks as a top-level findAll: beforeFindAll can scope the query
    // (e.g. tenant filter), afterFindAll sees the decorated rows.
    // Child filters are checked against the child's own fields, not the parent's.
    assertFiltersAllowed(rawParams.filter, {
      ...sub,
      filterAllowlist: extractFindAllFilter(sub.operations?.findAll),
    });
    const parent = this.parentHookContext(parentId);
    const params = await applyBeforeFindAll(rawParams, sub, this.adapter, request, parent);

    if (sub.childKind === 'custom') {
      const findAll = childRepositoryFn(sub, 'findAll', this.config.name);
      const result = await findAll(
        this.toId(parentId),
        params,
        childCtx({
          parentConfig: this.config,
          prisma: this.prisma,
          op: 'findAll',
          parentId: this.toId(parentId),
          params,
          request,
        }),
      );
      const typedResult = result as { data?: unknown[]; count?: number } | undefined;
      const rows: unknown[] = typedResult?.data ?? [];
      const afterRead = sub.hooks?.afterRead;
      const decorated = afterRead
        ? await Promise.all(
            rows.map((row) =>
              afterRead(row, {
                dataSource: this.adapter,
                prisma: this.prisma,
                op: 'findAll',
                request,
                parent,
              }),
            ),
          )
        : rows;
      const labeled = (decorated as unknown[]).map((r) =>
        applyValueLabelColumns(r as Record<string, unknown>, resolveValueLabelColumns(sub.columns)),
      );
      const data = await applyAfterFindAll(labeled, sub, this.adapter, request, parent);
      return { data: data as T[], count: typedResult?.count ?? labeled.length };
    }

    const childModel = getDelegate(this.prisma, sub.childModel);
    if (!childModel)
      throw new Error(`Prisma model "${sub.childModel}" not found`);

    const childFilterWhere = this.buildWhere(params.filter);
    const childSearchWhere = ReadRepository.searchWhere(sub.search, params.q);
    const childScopedWhere = sub.relationType !== 'manyToMany'
      ? { [sub.foreignKey]: this.toId(parentId) }
      : undefined;
    const andClauses = [childFilterWhere, childSearchWhere, childScopedWhere].filter(Boolean);
    const where = andClauses.length > 1 ? { AND: andClauses } : (andClauses[0] ?? undefined);
    const includeClause = buildIncludeClause(sub.childInclude);
    const childSort = orderableChildSort(params.sort, childModel, sub);

    const [data, count] = await Promise.all([
      childModel.findMany({
        where,
        take: params.pageSize,
        skip: offsetOf(params),
        orderBy: childSort
          ? buildChildSortClause(childSort, params.sortDir)
          : undefined,
        ...(includeClause && { include: includeClause }),
      }),
      childModel.count({ where }),
    ]);

    const withCalc = sub.calculatedColumns?.length
      ? await mergeCalculatedColumnsForRows(
          data as Row[],
          sub.calculatedColumns,
          sub.childTable ?? sub.childModel,
          this.prisma,
          sub.idField ?? 'id',
          this.adapter.provider,
        )
      : data;

    const afterRead = sub.hooks?.afterRead;
    const decorated = afterRead
      ? await Promise.all(
          (withCalc as unknown[]).map((row) =>
            afterRead(row, {
              dataSource: this.adapter,
              prisma: this.prisma,
              op: 'findAll',
              request,
              parent,
            }),
          ),
        )
      : withCalc;

    const labeled = (decorated as unknown[]).map((r) =>
      applyValueLabelColumns(r as Record<string, unknown>, resolveValueLabelColumns(sub.columns)),
    );
    const rows = await applyAfterFindAll(labeled, sub, this.adapter, request, parent);
    return { data: rows as T[], count };
  }

  /**
   * Fetch a single child record. When `parentId` is supplied the query also filters by the foreign key.
   * @throws {NotFoundException} When no matching record is found.
   */
  async findOneChild(
    sub: SubResourceConfig,
    childId: string | number,
    parentId?: string | number,
    request?: unknown,
  ): Promise<unknown> {
    if (sub.childKind === 'custom') {
      if (parentId === undefined) {
        throw new BadRequestException(
          `Sub-resource "${sub.childRoute}" of "${this.config.name}" requires a parent id.`,
        );
      }
      const findOne = childRepositoryFn(sub, 'findOne', this.config.name);
      const row = await findOne(
        this.toId(parentId),
        (sub.idType ?? 'string') === 'number' ? +childId : String(childId),
        childCtx({
          parentConfig: this.config,
          prisma: this.prisma,
          op: 'findOne',
          parentId: this.toId(parentId),
          id: childId,
          request,
        }),
      );
      if (row === null || row === undefined) {
        throw new NotFoundException(
          `${sub.childRoute} with id ${childId} not found`,
        );
      }
      return sub.hooks?.afterRead
        ? sub.hooks.afterRead(row, {
            dataSource: this.adapter,
            prisma: this.prisma,
            op: 'findOne',
            request,
            parent: this.parentHookContext(parentId),
          })
        : row;
    }

    const childModel = getDelegate(this.prisma, sub.childModel);
    if (!childModel)
      throw new Error(`Prisma model "${sub.childModel}" not found`);

    const id =
      (sub.idType ?? 'string') === 'number' ? +childId : String(childId);
    const idField = sub.idField ?? 'id';
    const where: Record<string, unknown> = { [idField]: id };
    if (parentId !== undefined && sub.relationType !== 'manyToMany')
      where[sub.foreignKey] = this.toId(parentId);

    const includeClause = buildIncludeClause(sub.childInclude);
    const record = await childModel.findFirst({
      where,
      ...(includeClause && { include: includeClause }),
    });
    if (!record)
      throw new NotFoundException(
        `${sub.childRoute} with id ${childId} not found`,
      );

    const [withCalc] = sub.calculatedColumns?.length
      ? await mergeCalculatedColumnsForRows(
          [record as Row],
          sub.calculatedColumns,
          sub.childTable ?? sub.childModel,
          this.prisma,
          sub.idField ?? 'id',
          this.adapter.provider,
        )
      : [record];

    // findOne (single child) keeps the scalar — see decorateOne.
    if (sub.hooks?.afterRead)
      return sub.hooks.afterRead(withCalc, {
        dataSource: this.adapter,
        prisma: this.prisma,
        op: 'findOne',
        request,
        parent: this.parentHookContext(parentId),
      });
    return withCalc;
  }
}
