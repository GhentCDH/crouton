import type { FieldType } from '@ghentcdh/crouton-core';
import { stringToFilter } from '@ghentcdh/crouton-core';

type EnumValue = { value: unknown; label: string };

export type FieldOption = {
  label: string;
  value: string;
  type?: FieldType;
  values?: EnumValue[];
};

/** Map an x-field-type hint (or JSON schema type/format) to a FieldType. */
export const resolveFieldType = (schema: Record<string, unknown>): FieldType => {
  const hint = schema['x-field-type'];
  if (hint === 'enum' || hint === 'number' || hint === 'date' || hint === 'boolean') return hint;
  if (schema['type'] === 'number' || schema['type'] === 'integer') return 'number';
  if (schema['format'] === 'date-time' || schema['format'] === 'date') return 'date';
  if (schema['type'] === 'boolean') return 'boolean';
  return 'string';
};

/** Field options derived from the filter schema properties (the filter allowlist). */
export const fieldsFromFilterSchema = (filterSchema?: Record<string, unknown>): FieldOption[] => {
  const properties = filterSchema?.['properties'] as Record<string, Record<string, unknown>> | undefined;
  if (!properties) return [];
  return Object.entries(properties).map(([key, schema]) => ({
    value: key,
    label: (schema['title'] as string | undefined) ?? key,
    type: resolveFieldType(schema),
    values: schema['x-values'] as FieldOption['values'],
  }));
};

/** Replace every filter on `key` with `next`, keeping filters on other fields. */
export const replaceFieldFilters = (filters: string[], key: string, next: string[]): string[] => [
  ...filters.filter((f) => stringToFilter(f).key !== key),
  ...next,
];
