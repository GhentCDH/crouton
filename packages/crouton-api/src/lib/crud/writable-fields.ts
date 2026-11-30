import { BadRequestException, type PipeTransform } from '@nestjs/common';

import type { JsonColumn } from '@ghentcdh/crouton-core';

export type WriteOp = 'create' | 'update';

type Options = {
  /** Keys always removed (e.g. a child's parent FK). */
  drop?: Iterable<string>;
  /** Extra keys allowed besides the columns (e.g. relation include names). */
  allow?: Iterable<string>;
};

/**
 * Whitelist a write body to the resource's writable columns: computed columns,
 * `creatable: false` (create) and `updatable: false` / the id column (update)
 * are dropped, as is anything not declared. Used where no Zod schema guards
 * the body (child routes, resources without `schema.ts`).
 *
 * Without column metadata nothing can be whitelisted: only `drop` applies.
 */
export const pickWritableFields = (
  columns: readonly JsonColumn[] | undefined,
  data: unknown,
  op: WriteOp,
  { drop = [], allow = [] }: Options = {},
): Record<string, unknown> => {
  if (!data || typeof data !== 'object' || Array.isArray(data))
    throw new BadRequestException('Request body must be a JSON object.');

  const dropped = new Set(drop);
  let allowed: Set<string> | undefined;
  if (columns?.length) {
    allowed = new Set(allow);
    for (const c of columns) {
      if (c.computed) continue;
      if (op === 'create' && c.creatable === false) continue;
      if (op === 'update' && (c.updatable === false || c.idField)) continue;
      allowed.add(c.id);
      if (c.column) allowed.add(c.column);
    }
  }
  return Object.fromEntries(
    Object.entries(data).filter(
      ([k]) => !dropped.has(k) && (!allowed || allowed.has(k)),
    ),
  );
};

/** Body pipe applying {@link pickWritableFields} for resources without a Zod schema. */
export class WritableFieldsPipe implements PipeTransform {
  constructor(
    private readonly columns: readonly JsonColumn[] | undefined,
    private readonly op: WriteOp,
  ) {}

  transform(value: unknown): Record<string, unknown> {
    return pickWritableFields(this.columns, value, this.op);
  }
}
