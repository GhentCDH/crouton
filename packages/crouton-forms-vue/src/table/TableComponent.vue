<template>
  <Table
    v-bind="properties"
    :display-columns="displayColumns"
    :page="hidePagination ? undefined : page"
    :multiselect="properties.multiselect || tableNodeOptions.selectable"
    :density="tableNodeOptions.density"
    :empty-text="tableNodeOptions.emptyText"
    :page-sizes="tableNodeOptions.pageSizes"
    :row-click="tableNodeOptions.rowClick"
    @sort="(id: string) => emits('sort', id)"
    @update-page="(page: number) => emits('updatePage', page)"
    @update-page-size="(size: number) => emits('updatePageSize', size)"
    @selection-change="(e: unknown) => emits('selectionChange', e)"
  >
    <template v-if="columnMenu" #header-menu="{ column }">
      <ColumnMenu
        :column="column"
        :sort="sort"
        :filters="filter"
        :filter-schema="filterSchema"
        :hidden-count="hiddenColumns.length"
        @sort-to="(id: string, dir: SortToDir) => emits('sortTo', id, dir)"
        @update-filters="(f: string[]) => emits('updateFilters', f)"
        @hide-column="(id: string) => emits('hideColumn', id)"
        @show-all-columns="emits('showAllColumns')"
      />
    </template>
  </Table>
</template>

<script setup lang="ts">
import type { Component } from 'vue';
import { computed } from 'vue';

import type { ColumnDef, TextCellType } from '@ghentcdh/crouton-core';
import { findColumnDef } from '@ghentcdh/crouton-core';
import type { Layout } from '@jsonforms/core';
import { Table } from '@ghentcdh/crouton-ui-vue';

import {
  TableComponentEmits,
  TableComponentProperties,
} from './TableComponent.properties';
import { defaultCellRenderers, findCellRenderer } from './cells';
import type { SortToDir } from './header/ColumnMenu.properties';
import ColumnMenu from './header/ColumnMenu.vue';

type TableLayout = Layout & { options?: Record<string, unknown> };

const properties = defineProps(TableComponentProperties);
const emits = defineEmits(TableComponentEmits);

const tableNodeOptions = computed(() => (properties.uiSchema as TableLayout)?.options ?? {});

const allRenderers = computed(() => [
  ...(properties.cellRenderers ?? []),
  ...defaultCellRenderers,
]);

const displayColumns = computed(() =>
  properties.uiSchema.elements.flatMap((e) => {
    const element = e as TextCellType;
    const def = findColumnDef(element, properties.schema);
    const type = (Array.isArray(def.type) ? def.type[0] : def.type) as string | undefined;
    if (properties.hiddenColumns.includes(def.id)) return [];
    const component = findCellRenderer(allRenderers.value, element);

    if (!component)
      console.warn(
        'No cell renderer found for',
        element.type,
        element.options?.format,
      );

    return [{
      ...def,
      label: (e.options?.['label'] as string | undefined) ?? def.id,
      type,
      component,
      onRefresh: () => emits('refresh'),
    } as ColumnDef & { component: Component | undefined } & { onRefresh: () => void }];
  }),
);
</script>
