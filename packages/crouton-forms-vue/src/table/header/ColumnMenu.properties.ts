import type { PropType } from 'vue';

import type { TableSort } from '@ghentcdh/crouton-ui-vue';

export type ColumnMenuColumn = {
  id: string;
  label?: string;
  options?: { sortable?: boolean; sortId?: string };
};

export const ColumnMenuProperties = {
  column: { type: Object as PropType<ColumnMenuColumn>, required: true as const },
  sort: { type: Object as PropType<TableSort> },
  /** Active filter strings in wire format, e.g. ["title:foo:contains"]. */
  filters: { type: Array as PropType<string[]>, default: () => [] },
  /** Filter JSON schema (the filter allowlist); the column is filterable when its id is a property. */
  filterSchema: { type: Object as PropType<Record<string, unknown>> },
  /** Number of columns hidden at runtime; shows "Show all columns" when > 0. */
  hiddenCount: { type: Number, default: 0 },
};

export type SortToDir = 'asc' | 'desc' | null;

export const ColumnMenuEmits = {
  sortTo: (_id: string, _dir: SortToDir) => true,
  updateFilters: (_filters: string[]) => true,
  hideColumn: (_id: string) => true,
  showAllColumns: () => true,
};
