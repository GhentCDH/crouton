// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../lodash-es-shim.d.ts" />
import { enumKey } from '@crouton/i18n';
import { cloneDeep } from 'lodash-es';
import { type Component, type Ref, computed, reactive, ref, watch } from 'vue';

import { type Action, type ResourceDefinition, type ViewColumnConfig, findColumnDef } from '@ghentcdh/crouton-core';

import { useCrouton } from '../composables/useCrouton';
import { type CsvColumn, getPath } from '../csv/csv';
import { useLanguage } from '../i18n/useLanguage';
import { computedAsync } from '../utils/computedAsync';
import { type Request } from '../utils/request';
import { customCellRenderers } from './renderers';
import { Resource } from './resource';
import {
  actions,
  backendAction,
  resourceModals,
  tableActions,
} from './resource.actions';
import { type ResourceApiInstance, resourceApi } from './resource.api';
import type { HandleEvent } from './resource.types';

type EnumOptionLike = { value: unknown; label?: string; [key: string]: unknown };
const isEnumOptionLike = (v: unknown): v is EnumOptionLike =>
  typeof v === 'object' && v !== null && 'value' in v;

const translateEnumValue = (val: unknown, enumName: string, t: (k: string, f?: string) => string): unknown => {
  if (!val || typeof val !== 'object') return val;
  if (Array.isArray(val)) {
    return val.map((v: unknown) =>
      isEnumOptionLike(v)
        ? { ...v, label: t(enumKey(enumName, String(v.value)), v.label) }
        : v,
    );
  }
  if (isEnumOptionLike(val)) return { ...val, label: t(enumKey(enumName, String(val.value)), val.label) };
  return val;
};

type UiSchemaNode = { type?: string; elements?: UiSchemaNode[]; options?: Record<string, unknown>; [key: string]: unknown };

/** Pick the display value of a relation / keyValue cell, mirroring RelationCell + TextCell. */
const displayOf = (val: unknown, displayKey: string | undefined): unknown => {
  if (!displayKey || val == null || typeof val !== 'object') return val;
  if (Array.isArray(val)) return val.map((v) => displayOf(v, displayKey));
  return getPath(val, displayKey);
};

const buildCsvColumns = (ui: UiSchemaNode | null, schema: unknown, hidden: string[] = []): CsvColumn[] =>
  (ui?.elements ?? [])
    .filter((e) => e.options?.['visible'] !== false)
    .flatMap((e) => {
      const { id } = findColumnDef(e as never, schema as never);
      if (hidden.includes(id)) return [];
      const o = e.options ?? {};
      const relationField = o['relationField'] as string | undefined;
      const dataPath = (o['dataPath'] as string | undefined) ?? id;
      const displayKey = (o['displayKey'] ?? o['key']) as string | undefined;
      return [{
        key: dataPath,
        label: (o['label'] as string | undefined) ?? id,
        value: (row: Record<string, unknown>) =>
          displayOf((relationField ? row[relationField] : undefined) ?? row[dataPath], displayKey),
      }];
    })
    .filter((c) => c.key);

/** Columns hidden from the header menu, remembered per resource in this browser. */
const useHiddenColumns = (resourceId: string) => {
  const key = `crouton:hidden-columns:${resourceId}`;
  let initial: string[] = [];
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(parsed)) initial = parsed.filter((v): v is string => typeof v === 'string');
  } catch {
    // Storage blocked or corrupt: start with every column visible.
  }
  const hidden = ref<string[]>(initial);
  watch(hidden, (value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage blocked: hiding still works for this session.
    }
  });
  return hidden;
};

/** When the table UI schema is a wrapper layout, extract the inner Table element. */
const resolveTableUiSchema = (ui: unknown): UiSchemaNode | null => {
  if (!ui || typeof ui !== 'object') return null;
  const u = ui as UiSchemaNode;
  if (u.type === 'Table') return u;
  return u.elements?.find((e) => e.type === 'Table') ?? u;
};

export type ActionStatus = { text: string; type: 'success' | 'warning' | 'error' | 'pending' };

export interface UseResourcesProperties {
  initialRequestParams?: Partial<Request>;
  onRequest?: (request: Request) => void;
  handleEvent?: HandleEvent;
  defaultUriParams?: Record<string, string>;
  readonly?: boolean;
  initialLoad?: boolean;
  inline?: boolean;
  /**
   * Override the built-in "view" action (row click and View button).
   * Receives the record id. When omitted, crouton opens its own view modal.
   */
  onView?: (id: unknown) => void;
}

export interface UseResource {
  id: string;
  operations: Record<string, unknown>;
  uiSchema: UiSchemaNode | null;
  schema: unknown;
  filterSchema: Record<string, unknown> | undefined;
  loading: boolean;
  data: unknown[];
  page: { count: number; pageSize: number; page: number; totalPages: number };
  sort: { sortColumn: string; sortDirection: string };
  filter: string[];
  search: string;
  /** Turns on the column header menu (sort / filter / hide) in TableComponent. */
  columnMenu: boolean;
  /** Column ids hidden from the column header menu (persisted per resource in localStorage). */
  hiddenColumns: string[];
  onSort: (id: string) => void;
  onSortTo: (id: string, dir: 'asc' | 'desc' | null) => void;
  onHideColumn: (id: string) => void;
  onShowAllColumns: () => void;
  onUpdatePage: (page: number) => void;
  onUpdatePageSize: (size: number) => void;
  onUpdateFilters: (filters: unknown) => void;
  onUpdateSearch: (search: string) => void;
  cellRenderers: unknown[];
  actions: unknown;
  backendAction: (action: Action) => Promise<unknown>;
  tableActions: unknown[];
  create: () => void;
  edit: (id: unknown) => void;
  view: (id: unknown) => void;
  delete: (id: unknown) => void;
  closeForm: (result: unknown) => Promise<void>;
  form: {
    component: Component;
    config: Record<string, unknown>;
    hideTable: boolean;
    customComponent: Component | null;
  } | null;
  api: ResourceApiInstance;
  reload: () => void;
  /** Visible table columns as CSV columns (localized labels, relation/enum display values). */
  csvColumns: CsvColumn[];
  /** All rows matching the current filter/search/sort (all pages), enum labels translated. */
  fetchAllRows: () => Promise<Record<string, unknown>[] | null>;
  lastAction: ActionStatus | null;
}

export const useResourcesByUri = (
  uri: string,
  params: UseResourcesProperties = {},
): Ref<UseResource | null | undefined> => {
  const crouton = useCrouton();

  return computedAsync(async () => {
    const config = await crouton.getFormByUri(uri);

    return useResources(config, params);
  });
};
export const useResourcesById = (
  id: string,
  params: UseResourcesProperties = {},
): Ref<UseResource | null | undefined> => {
  const crouton = useCrouton();

  // Build the controller once the definition has loaded; calling useResources
  // synchronously saw an undefined config and returned null for good (#615).
  return computedAsync(async () => {
    const config = await crouton.getFormDefById(id);

    return useResources(config, params);
  });
};

export const useResources = (
  formDef: ResourceDefinition | null | undefined,
  {
    initialRequestParams = {},
    onRequest = () => {
      //
    },
    handleEvent = () => {
      //
    },
    defaultUriParams = {},
    readonly = false,
    initialLoad = true,
    inline = false,
    onView,
  }: UseResourcesProperties = {},
): UseResource | null => {
  if (!formDef) return null;

  const _formDef = cloneDeep(formDef);
  const api = resourceApi(_formDef, defaultUriParams);
  const resource = new Resource(
    _formDef,
    api,
    initialRequestParams,
    onRequest,
    initialLoad,
  );

  const filterSchema = (resolveTableUiSchema(_formDef.schemas.table.ui)?.options?.['filter'] as { schema?: Record<string, unknown> } | undefined)?.schema;

  const { translator } = useLanguage();
  const enumCols: ViewColumnConfig[] = ((_formDef.schemas.table as unknown as { columns?: ViewColumnConfig[] }).columns ?? []).filter(
    (c: ViewColumnConfig) => c.enumName,
  );
  const translateRows = (rows: Record<string, unknown>[]) =>
    rows.map((row) => {
      const out: Record<string, unknown> = { ...row };
      for (const col of enumCols) out[col.id] = translateEnumValue(out[col.id], col.enumName ?? '', translator);
      return out;
    });
  const data =
    enumCols.length === 0
      ? resource.data
      : computed(() => translateRows((resource.data.value as Record<string, unknown>[]) ?? []));

  const tableUi = resolveTableUiSchema(_formDef.schemas.table.ui);
  const hiddenColumns = useHiddenColumns(formDef.id);
  const csvColumns = computed(() => buildCsvColumns(tableUi, _formDef.schemas.table.data, hiddenColumns.value));
  const fetchAllRows = async () => {
    const rows = (await resource.loadAll()) as Record<string, unknown>[] | null;
    return rows && translateRows(rows);
  };

  if (readonly) {
    _formDef.operations.delete = null;
    _formDef.operations.update = null;
    _formDef.operations.create = null;
  }

  const lastAction = ref<ActionStatus | null>(null);
  let _lastActionTimer: ReturnType<typeof setTimeout> | undefined;

  const setStatus = (status: ActionStatus | null, autoClear = true) => {
    clearTimeout(_lastActionTimer);
    lastAction.value = status;
    if (status && autoClear) {
      _lastActionTimer = setTimeout(
        () => { lastAction.value = null; },
        // Warnings (e.g. partial sends) need time to be read.
        status.type === 'warning' ? 8000 : status.type === 'error' ? 5000 : 3000,
      );
    }
  };

  const setCrudStatus = (type: 'created' | 'updated' | 'deleted') => {
    const { t } = useLanguage();
    const title = _formDef.title ?? 'Record';
    const text =
      type === 'created' ? `${title} ${t('notifications.created', 'created')}`
      : type === 'updated' ? `${title} ${t('notifications.updated', 'updated')}`
      : t('notifications.deleted', 'Record deleted');
    setStatus({ text, type: 'success' });
  };

  const resourceModal = resourceModals(
    api,
    resource,
    _formDef,
    handleEvent,
    inline,
    setCrudStatus,
  );

  return reactive({
    id: formDef.id,
    operations: _formDef.operations ?? {},
    uiSchema: tableUi,
    schema: _formDef.schemas.table.data,
    filterSchema,
    loading: resource.loading,
    data,
    page: resource.pageData,
    sort: resource.sort,
    filter: resource.filters,
    columnMenu: true,
    hiddenColumns,
    onSortTo: resource.sortTo,
    onHideColumn: (id: string) => {
      if (!hiddenColumns.value.includes(id)) hiddenColumns.value = [...hiddenColumns.value, id];
    },
    onShowAllColumns: () => {
      hiddenColumns.value = [];
    },
    search: initialRequestParams.q ?? '',
    onSort: resource.onSort,
    onUpdatePage: resource.updatePage,
    onUpdatePageSize: resource.updatePageSize,
    onUpdateFilters: resource.updateFilters,
    onUpdateSearch: resource.updateSearch,
    cellRenderers: [...customCellRenderers, ...useCrouton().cellRenderers],
    actions: actions(
      api,
      resource,
      _formDef,
      defaultUriParams,
      handleEvent,
      readonly,
      resourceModal,
      setStatus,
      onView,
    ),
    backendAction: (action: Action) =>
      backendAction(resource, formDef, defaultUriParams, action, setStatus),
    tableActions: tableActions(resource, _formDef, setStatus),
    create: resourceModal.create,
    edit: resourceModal.edit,
    view: resourceModal.view,
    delete: resourceModal.delete,
    closeForm: resourceModal.closeForm,
    form: resourceModal.form,
    reload: () => resource.reload(),
    csvColumns,
    fetchAllRows,
    api,
    lastAction,
  }) as unknown as UseResource;
};
