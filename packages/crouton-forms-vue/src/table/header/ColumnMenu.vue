<template>
  <div ref="anchorRef" class="inline-flex shrink-0">
    <button
      type="button"
      class="btn btn-ghost btn-xs px-1"
      :class="hasFilter ? 'text-primary' : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100'"
      :popovertarget="panelId"
      :aria-label="t('table.columnMenu', 'Column options')"
      :title="t('table.columnMenu', 'Column options')"
      :data-testid="`column-menu-${column.id}`"
    >
      <Icon :icon="hasFilter ? IconEnum.Funnel : IconEnum.ChevronDown" size="sm" />
    </button>

    <div
      :id="panelId"
      ref="panelRef"
      popover
      data-testid="column-menu-panel"
      class="w-80 border border-base-200 rounded-xl bg-base-100 text-base-content font-normal shadow-lg p-2"
      :style="panelStyle"
      @beforetoggle="onBeforeToggle"
    >
      <!-- Content only while open: one menu per header would otherwise keep a hidden filter editor each. -->
      <template v-if="isOpen">
      <ul class="menu menu-sm p-0 w-full">
        <template v-if="sortable">
          <li v-for="dir in (['asc', 'desc'] as const)" :key="dir">
            <button
              type="button"
              :class="{ 'bg-base-200 font-semibold': sortDir === dir }"
              :aria-pressed="sortDir === dir"
              @click="sortTo(dir)"
            >
              <Icon :icon="dir === 'asc' ? IconEnum.BarsArrowUp : IconEnum.BarsArrowDown" size="sm" />
              <span class="flex-1">
                {{ dir === 'asc' ? t('table.sortAsc', 'Sort ascending') : t('table.sortDesc', 'Sort descending') }}
              </span>
              <Icon v-if="sortDir === dir" :icon="IconEnum.Check" size="sm" />
            </button>
          </li>
          <li v-if="sortDir">
            <button type="button" @click="sortTo(null)">
              <Icon :icon="IconEnum.Close" size="sm" />
              {{ t('table.clearSort', 'Clear sort') }}
            </button>
          </li>
        </template>
        <li>
          <button type="button" @click="hide">
            <span class="w-4" />
            {{ t('table.hideColumn', 'Hide column') }}
          </button>
        </li>
        <li v-if="hiddenCount > 0">
          <button type="button" @click="showAll">
            <Icon :icon="IconEnum.View" size="sm" />
            {{ t('table.showAllColumns', 'Show all columns') }} ({{ hiddenCount }})
          </button>
        </li>
      </ul>

      <!-- Collapsed unless this column already has a filter. -->
      <details v-if="field" :open="hasFilter" class="border-t border-base-200 mt-1 pt-1">
        <summary class="px-2 py-1 text-xs font-semibold flex items-center gap-1 cursor-pointer select-none rounded hover:bg-base-200">
          <Icon :icon="IconEnum.Funnel" size="sm" />
          <span class="flex-1">{{ t('table.filterColumn', 'Filter') }}</span>
          <Icon :icon="IconEnum.ChevronDown" size="sm" class="chevron" />
        </summary>

        <div class="pt-2">
          <div v-if="isEnum" class="flex flex-col gap-1 px-2 max-h-64 overflow-y-auto">
            <label
              v-for="option in field.values"
              :key="String(option.value)"
              class="flex items-center gap-2 cursor-pointer"
            >
              <input v-model="checked" type="checkbox" class="checkbox checkbox-xs" :value="option.value" />
              <span>{{ option.label }}</span>
            </label>
          </div>
          <div v-else class="px-2">
            <FilterRowInput v-model="row" :fields="[field]" :fixed-field="true" />
          </div>

          <div class="flex justify-end gap-2 px-2 pt-3">
            <Btn v-if="hasFilter" size="xs" :color="'ghost'" @click="clearFilter">
              {{ t('table.clearFilter', 'Clear filter') }}
            </Btn>
            <Btn size="xs" @click="applyFilter">{{ t('actions.apply', 'Apply') }}</Btn>
          </div>
        </div>
      </details>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from 'vue';

import {
  type Filter,
  filterToString,
  OperatorNoValue,
  OperatorsByType,
  parseListValue,
  stringToFilter,
} from '@ghentcdh/crouton-core';
import {
  anchoredStyle,
  Btn,
  fixedStyleBelow,
  Icon,
  IconEnum,
  supportsAnchorPositioning,
} from '@ghentcdh/crouton-ui-vue';

import { useUiTranslator } from '../../composables/useUiTranslator';
import { fieldsFromFilterSchema, replaceFieldFilters } from '@crouton/frontend-core';
import FilterRowInput from '../filter/FilterRowInput.vue';
import { ColumnMenuEmits, ColumnMenuProperties, type SortToDir } from './ColumnMenu.properties';

const props = defineProps(ColumnMenuProperties);
const emit = defineEmits(ColumnMenuEmits);
const t = useUiTranslator();

const panelId = `column-menu-${useId()}`;
const anchorRef = ref<HTMLElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);
const panelStyle = ref<Record<string, string>>({});

const sortable = computed(() => props.column.options?.sortable !== false);
const sortId = computed(() => props.column.options?.sortId ?? props.column.id);
/** Current direction when the table is sorted on this column, else null. */
const sortDir = computed(() =>
  props.sort?.sortColumn === sortId.value ? (props.sort.sortDirection as 'asc' | 'desc') : null,
);

// ponytail: exact id match against the filter allowlist; relation columns whose
// id differs from the filter key get no Filter section.
const field = computed(() => fieldsFromFilterSchema(props.filterSchema).find((f) => f.value === props.column.id));
const isEnum = computed(() => field.value?.type === 'enum' && !!field.value.values?.length);
const fieldFilters = computed(() =>
  props.filters.map(stringToFilter).filter((f) => f.key === field.value?.value),
);
const hasFilter = computed(() => fieldFilters.value.length > 0);

const row = ref<Filter>({ key: '', value: '', operator: 'contains' });
const checked = ref<unknown[]>([]);


/** Load the current filter for this column into the editor when the panel opens. */
const resetEditor = () => {
  const f = field.value;
  if (!f) return;
  const current = fieldFilters.value[0];
  row.value = current ?? { key: f.value, value: '', operator: OperatorsByType[f.type ?? 'string'][0] };
  checked.value =
    current?.operator === 'in' ? parseListValue(current.value)
    : current?.operator === 'equals' ? [current.value]
    : [];
};

const isOpen = ref(false);

const onBeforeToggle = (event: Event) => {
  isOpen.value = (event as ToggleEvent).newState === 'open';
  if (!isOpen.value || !anchorRef.value) return;
  panelStyle.value = supportsAnchorPositioning() ? anchoredStyle('end') : fixedStyleBelow(anchorRef.value, 'end');
  resetEditor();
};

const close = () => panelRef.value?.hidePopover();

const sortTo = (dir: SortToDir) => {
  emit('sortTo', sortId.value, dir);
  close();
};

const hide = () => {
  emit('hideColumn', props.column.id);
  close();
};

const showAll = () => {
  emit('showAllColumns');
  close();
};

const setFieldFilters = (next: string[]) => {
  if (!field.value) return;
  emit('updateFilters', replaceFieldFilters(props.filters, field.value.value, next));
  close();
};

const applyFilter = () => {
  if (!field.value) return;
  if (isEnum.value) {
    setFieldFilters(
      checked.value.length
        ? [filterToString({ key: field.value.value, operator: 'in', value: JSON.stringify(checked.value) })]
        : [],
    );
    return;
  }
  const valid = row.value.value || OperatorNoValue.has(row.value.operator);
  setFieldFilters(valid ? [filterToString(row.value)] : []);
};

const clearFilter = () => setFieldFilters([]);
</script>

<style scoped>
summary::-webkit-details-marker {
  display: none;
}
summary {
  list-style: none;
}
details[open] .chevron {
  transform: rotate(180deg);
}
</style>
