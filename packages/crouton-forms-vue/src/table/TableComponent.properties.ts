import type { JsonSchema, Layout } from '@jsonforms/core';
import type { PropType } from 'vue';

import type {
  TableAction,
  TablePage,
  TableSort,
} from '@ghentcdh/crouton-ui-vue';

import type { CellRendererEntry } from './cells';

export const TableComponentProperties = {
  id: { type: String, required: true as const },
  uiSchema: { type: Object as PropType<Layout>, required: true as const },
  schema: { type: Object as PropType<JsonSchema>, required: true as const },
  loading: { type: Boolean, default: false as const },
  multiselect: { type: Boolean, default: false as const },
  actions: { type: Array as PropType<TableAction[]>, default: [] },
  data: { type: Array as PropType<Array<{ id: number | string } & Record<string, unknown>>> },
  page: { type: Object as PropType<TablePage> },
  sort: { type: Object as PropType<TableSort> },
  cellRenderers: { type: Array as PropType<CellRendererEntry[]>, default: [] },
  hidePagination: { type: Boolean, default: false as const },
  /** Filter JSON schema (allowlist); enables the Filter section of the column header menu. */
  filterSchema: { type: Object as PropType<Record<string, unknown>> },
  /** Active filter strings in wire format, e.g. ["title:foo:contains"]. */
  filter: { type: Array as PropType<string[]>, default: () => [] },
  /** Column ids hidden at runtime from the column header menu. */
  hiddenColumns: { type: Array as PropType<string[]>, default: () => [] },
  /** Show the column header menu (sort / filter / hide); resource tables turn it on. */
  columnMenu: { type: Boolean, default: false as const },
};

export const TableComponentEmits = [
  'updatePage',
  'updatePageSize',
  'sort',
  'selectionChange',
  'refresh',
  'sortTo',
  'updateFilters',
  'hideColumn',
  'showAllColumns',
];
