import { includeRelationNames } from '../data-access/write.repository';
import type { SubResourceConfig } from '../resource/SubResource.schema';
import { type WriteOp, pickWritableFields } from '../writable-fields';

/**
 * Child create/update bodies have no Zod schema: whitelist them to the child's
 * writable columns (+ included relations) and never let the client set the
 * parent FK — the route's parent decides it.
 */
export const childWriteBody = (
  sub: SubResourceConfig,
  body: unknown,
  op: WriteOp,
): Record<string, unknown> =>
  pickWritableFields(sub.columns, body, op, {
    drop: [sub.foreignKey, ...(op === 'update' ? [sub.idField ?? 'id'] : [])],
    allow: includeRelationNames(sub.childInclude),
  });
