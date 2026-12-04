<template>
  <div class="flex gap-2" :class="fixedField ? 'flex-col items-stretch' : 'items-center'">
    <SelectComponent
      v-if="!fixedField"
      size="sm"
      :value="modelValue.key"
      :options="fields"
      :clearable="false"
      @change="(e: unknown) => onFieldChange((e as {value: string}).value)"
    />
    <SelectComponent
      size="sm"
      :value="modelValue.operator"
      :options="operatorOptions"
      :width="valueWidth"
      :hide-label="fixedField"
      :hide-errors="fixedField"
      :clearable="false"
      @change="(e: unknown) => onOperatorChange((e as {value: OperatorType}).value)"
    />
    <SelectComponent
      v-if="!noValue && !isList && currentField?.type === 'enum'"
      size="sm"
      :value="modelValue.value"
      :options="currentField.values ?? []"
      :width="valueWidth"
      :hide-label="fixedField"
      :hide-errors="fixedField"
      :clearable="false"
      @change="(e: unknown) => update('value', (e as {value: string}).value)"
    />
    <Input
      v-else-if="!noValue"
      size="sm"
      :placeholder="t('filter.enterValue', 'Enter a value')"
      :width="valueWidth"
      :hide-label="fixedField"
      :hide-errors="fixedField"
      :model-value="modelValue.value"
      :clearable="true"
      @update:model-value="update('value', $event)"
    />
    <div v-else-if="!fixedField" class="flex-1 min-w-0" />
    <Btn
      v-if="!fixedField"
      :icon="IconEnum.Delete"
      size="xs"
      :outline="true"
      color="error"
      :no-border="true"
      :tooltip="t('filter.removeFilter', 'Remove filter')"
      :aria-label="t('filter.removeFilter', 'Remove filter')"
      @click="$emit('remove')"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import {
  type Filter,
  OperatorNoValue,
  OperatorOptions,
  OperatorsByType,
  type OperatorType,
} from '@ghentcdh/crouton-core';
import {
  Btn,
  IconEnum,
  Input,
  SelectComponent,
} from '@ghentcdh/crouton-ui-vue';
import { useUiTranslator } from '../../composables/useUiTranslator';
import type { FieldOption } from '@crouton/frontend-core';

const t = useUiTranslator();

const props = defineProps<{
  modelValue: Filter;
  fields: FieldOption[];
  /**
   * The field is fixed (column header menu): hide the field select and remove
   * button, stack operator and value at full width.
   */
  fixedField?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: Filter];
  remove: [];
}>();

const currentField = computed(() =>
  props.fields.find((f) => f.value === props.modelValue.key),
);

const operatorOptions = computed(() => {
  const type = currentField.value?.type ?? 'string';
  const allowed = OperatorsByType[type];
  // Keep the current operator listed even when the UI doesn't offer it
  // (e.g. an `in` filter set from the column header menu).
  return OperatorOptions.filter((o) => allowed.includes(o.value) || o.value === props.modelValue.operator).map((o) => ({
    value: o.value,
    label: t(`filter.${o.value}`, o.label),
  }));
});

/** `in` / `not_in` carry a JSON array value: edit it as text, not as a single enum value. */
const isList = computed(() => props.modelValue.operator === 'in' || props.modelValue.operator === 'not_in');

/** `undefined` keeps the controls' default width. */
const valueWidth = computed(() => (props.fixedField ? '!w-full' : undefined));

const noValue = computed(() => OperatorNoValue.has(props.modelValue.operator));

const update = (key: keyof Filter, value: Filter[keyof Filter]) => {
  emit('update:modelValue', { ...props.modelValue, [key]: value });
};

/** When switching field, reset operator to first valid one for the new field type. */
const onFieldChange = (key: string) => {
  const field = props.fields.find((f) => f.value === key);
  const type = field?.type ?? 'string';
  const validOps = OperatorsByType[type];
  const currentOp = props.modelValue.operator;
  const op: OperatorType = validOps.includes(currentOp)
    ? currentOp
    : validOps[0];
  emit('update:modelValue', {
    ...props.modelValue,
    key,
    operator: op,
    value: '',
  });
};

/** When switching to a no-value operator, clear the value field. */
const onOperatorChange = (op: OperatorType) => {
  emit('update:modelValue', {
    ...props.modelValue,
    operator: op,
    value: OperatorNoValue.has(op) ? '' : props.modelValue.value,
  });
};
</script>
