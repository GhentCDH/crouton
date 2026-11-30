import { z } from 'zod';

import { PositiveRequestNumber, StringOrArray } from './zod.types';

export const SortDirEnum = z.enum(['asc', 'desc']);
export type SortDir = z.infer<typeof SortDirEnum>;

/** Server-enforced upper bound for `pageSize`; larger values are rejected (400). */
export const MAX_PAGE_SIZE = 10000;

export const RequestSchema = z.object({
  page: PositiveRequestNumber().optional().default(1),
  pageSize: PositiveRequestNumber().max(MAX_PAGE_SIZE).optional().default(20),
  sort: z.string().optional().default('id'),
  sortDir: SortDirEnum.optional().default('asc'),
  // Filter is of the format key:value:operator (e.g. name:john:eq) operator is optional
  filter: StringOrArray().optional().default([]),
  q: z.string().optional(),
  include: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .default([])
    .transform((val) => {
      const arr = Array.isArray(val) ? val : [val];
      return arr.flatMap((s) => s.split(',').map((v) => v.trim()).filter(Boolean));
    }),
});

export type ListRequest = z.infer<typeof RequestSchema>;
export type ListRequestInput = z.input<typeof RequestSchema>;

/** @deprecated Use `ListRequest` instead — `Request` shadows the global DOM `Request` type. */
export type Request = ListRequest;

export const RequestSchemaWithOffset = RequestSchema.transform((schema) => {
  const { page, pageSize, sort } = schema;
  return {
    ...schema,
    sort: sort || 'id',
    offset: (page - 1) * pageSize,
  };
});

export type ListRequestWithOffset = z.infer<typeof RequestSchemaWithOffset>;

/**
 * Zero-based row offset for a list request.
 *
 * Controllers validate query params with `RequestSchema` (no `offset`), while
 * `RequestSchemaWithOffset` adds one — so consumers cannot rely on the field
 * being present. Derive it here instead of duplicating the arithmetic at every
 * call site.
 */
export const offsetOf = (params: ListRequest): number =>
  (params as Partial<ListRequestWithOffset>).offset ??
  (params.page - 1) * params.pageSize;
