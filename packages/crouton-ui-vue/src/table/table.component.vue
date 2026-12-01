<template>
  <div class="border border-gray-200" :class="density === 'compact' ? 'crouton-table-compact' : ''">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead
          class="text-xs text-text-muted font-medium border-b border-gray-200 border-solid sticky top-0 rounded-md"
        >
          <tr class="border-b border-gray-200">
            <th
              v-if="multiselect"
              class="px-3 py-1 w-10 text-left border-r border-gray-200"
            >
              <input
                type="checkbox"
                :checked="allSelected"
                :indeterminate="someSelected"
                class="cursor-pointer"
                @change="toggleAll"
              />
            </th>
            <th
              v-for="column in visibleColumns"
              :key="column.scope"
              class="group relative px-3 py-1 text-left font-semibold text-text-accent hover:bg-gray-50 select-none border-r border-gray-200"
              :class="{
                'sticky left-0 bg-white z-10 shadow-[4px_0_6px_-2px_rgba(0,0,0,0.05)]': column.options?.pin === 'left',
                'sticky right-10 bg-white z-10 shadow-[-4px_0_6px_-2px_rgba(0,0,0,0.05)]': column.options?.pin === 'right',
              }"
              :style="columnHeaderStyle(column)"
              :title="column.options?.headerTooltip"
            >
              <div class="flex items-center gap-1">
                <SortHeader class="flex-1 min-w-0" :column="column" v-bind="sort" @sort="onSort" />
                <slot name="header-menu" :column="column" />
              </div>
            </th>
            <th
              class="sticky right-0 w-10 cursor-grab rounded-tr-md visible bg-white shadow-[-4px_0_6px_-2px_rgba(0,0,0,0.05)]"
            >
              &nbsp;
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td
              :colspan="visibleColumns.length + 1 + (multiselect ? 1 : 0)"
              class="text-center p-2"
            >
              <span class="loading loading-bars loading-xs" />
            </td>
          </tr>
          <tr v-else-if="!data?.length">
            <td
              :colspan="visibleColumns.length + 1 + (multiselect ? 1 : 0)"
              class="text-center p-8 font-bold"
            >
              {{ emptyText }}
            </td>
          </tr>
          <tr
            v-for="item in data"
            :key="item.id"
            :ui-id="`table_${item.id}`"
            class="hover:bg-gray-100 transition-none transition-colors border-b border-gray-200"
            :class="rowClick && rowClick !== 'none' ? 'cursor-pointer' : ''"
            @click="onRowClick(item)"
          >
            <td v-if="multiselect" class="py-1 px-3">
              <input
                type="checkbox"
                :checked="selectedIds.has(item.id)"
                class="cursor-pointer"
                @change="toggleRow(item)"
              />
            </td>
            <td
              v-for="column in visibleColumns"
              :key="column.scope"
              class="py-1 px-3 text-sm overflow-hidden"
              :class="{
                'sticky left-0 bg-white z-10 shadow-[4px_0_6px_-2px_rgba(0,0,0,0.05)]': column.options?.pin === 'left',
                'sticky right-10 bg-white z-10 shadow-[-4px_0_6px_-2px_rgba(0,0,0,0.05)]': column.options?.pin === 'right',
              }"
              :style="column.options?.align ? ({ textAlign: column.options.align } as CSSProperties) : undefined"
            >
              <div
                class="px-3 flex items-center gap-2 rounded-sm relative hover:border hover:bg-gray-50 hover:border-gray-200 border-transparent max-w-56"
                style="min-width: 100%; min-height: 38px"
              >
                <div :style="truncateStyle(column.options?.truncate)">
                  <component
                    :is="column.component"
                    v-bind="column"
                    :data="item"
                    :column="column"
                    :sort="sort"
                    :page="page"
                  />
                </div>
              </div>
            </td>
            <td
              class="align-middle p-0 sticky right-0 bg-white hover:bg-gray-50 shadow-[-4px_0_6px_-2px_rgba(0,0,0,0.05)]"
            >
              <span
                class="px-3 py-1 items-center justify-end gap-1 flex whitespace-nowrap"
              >
                <template v-for="action of defaultActions" :key="action.label">
                  <Btn
                    v-if="!action.visible || action.visible(item)"
                    :aria-label="action.tooltip ?? action.label"
                    :data-testid="action.icon ? `btn-action-${action.icon.toLowerCase()}` : undefined"
                    :icon="action.icon"
                    :loading="action.loading?.(item) ?? false"
                    :color="Color.secondary"
                    size="xs"
                    @click.stop="action.action(item)"
                  >
                    <span v-if="action.label">{{ action.label }}</span>
                  </Btn>
                </template>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <template v-if="page">
      <PaginationComponent
        class="p-3"
        :total-items="page.count"
        :items-per-page="page.pageSize"
        :current-page="page.page"
        :page-size-options="pageSizes"
        @update-page="onUpdatePage"
        @update-page-size="onUpdatePageSize"
      />
    </template>
  </div>
</template>

<script lang="ts">
export default { inheritAttrs: false };
</script>

<script lang="ts" setup>
import { computed, ref, useAttrs, watch } from 'vue';
import type { CSSProperties } from 'vue';

import SortHeader from './header/sort.header.vue';
import PaginationComponent from './pagination.component.vue';
import {
  TableComponentEmits,
  TableComponentProperties,
} from './table.component.properties';
import Btn from '../button/btn.vue';
import { Color } from '../const/colors';
import { IconEnum } from '../icons';

const properties = defineProps(TableComponentProperties);

const visibleColumns = computed(() =>
  (properties.displayColumns ?? []).filter((c) => (c as any).options?.visible !== false),
);

const columnHeaderStyle = (column: any) => {
  const w = column.options?.width ?? column.width;
  const min = column.options?.minWidth;
  const max = column.options?.maxWidth;
  const align = column.options?.align;
  return {
    ...(w ? { width: w, maxWidth: max ?? w, minWidth: min ?? w } : { minWidth: min ?? '150px', ...(max ? { maxWidth: max } : {}) }),
    ...(align ? { textAlign: align } : {}),
  };
};

const truncateStyle = (truncate: boolean | number | undefined) => {
  if (!truncate) return { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
  if (truncate === true) return { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
  return { display: '-webkit-box', WebkitLineClamp: truncate, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' };
};

// Multiselect
const selectedIds = ref<Set<any>>(new Set());

watch(
  () => properties.data,
  () => {
    selectedIds.value.clear();
  },
);

const allSelected = computed(
  () =>
    !!properties.data?.length &&
    properties.data.every((item) => selectedIds.value.has(item.id)),
);

const someSelected = computed(
  () =>
    !!properties.data?.some((item) => selectedIds.value.has(item.id)) &&
    !allSelected.value,
);

const toggleRow = (item: any) => {
  const next = new Set(selectedIds.value);
  if (next.has(item.id)) next.delete(item.id);
  else next.add(item.id);
  selectedIds.value = next;
  emits(
    'selectionChange',
    properties.data?.filter((d) => next.has(d.id)) ?? [],
  );
};

const toggleAll = () => {
  if (allSelected.value) {
    selectedIds.value = new Set();
  } else {
    selectedIds.value = new Set(properties.data?.map((item) => item.id) ?? []);
  }
  emits(
    'selectionChange',
    properties.data?.filter((d) => selectedIds.value.has(d.id)) ?? [],
  );
};

const defaultActions = computed(() => {
  // Copy: pushing into the prop array would add the defaults again on every recompute.
  const actions = [...(properties.actions ?? [])];
  if (hasView.value) {
    actions.push({
      tooltip: 'View',
      icon: IconEnum.View,
      action: view,
      kind: 'view',
    });
  }
  if (hasEdit.value) {
    actions.push({
      tooltip: 'Edit',
      icon: IconEnum.Edit,
      action: edit,
      kind: 'edit',
    });
  }
  if (hasDelete.value) {
    actions.push({
      tooltip: 'Delete',
      icon: IconEnum.Delete,
      action: deleteFn,
    });
  }
  return actions;
});

const emits = defineEmits(TableComponentEmits);
const attrs = useAttrs();

const hasView = computed(() => 'onView' in attrs);
const hasEdit = computed(() => 'onEdit' in attrs);
const hasDelete = computed(() => 'onDelete' in attrs);

const view = (data: unknown) => {
  (attrs.onView as Function)?.(data);
};
const edit = (data: unknown) => {
  (attrs.onEdit as Function)?.(data);
};

const deleteFn = (data: unknown) => {
  (attrs.onDelete as Function)?.(data);
};

const onUpdatePage = (page: number) => {
  emits('updatePage', page);
};

const onUpdatePageSize = (size: number) => {
  emits('updatePageSize', size);
};

const onSort = (id: string) => {
  emits('sort', id);
};

// Same action as the row's view/edit button: resource tables pass it in `actions`,
// plain tables via `@view` / `@edit` (both end up in defaultActions).
const onRowClick = (item: any) => {
  if (!properties.rowClick || properties.rowClick === 'none') return;
  const action = defaultActions.value.find((a) => a.kind === properties.rowClick);
  if (!action || (action.visible && !action.visible(item))) return;
  action.action(item);
};
</script>
