<template>
  <div>
    <div
      :class="[
        'flex gap-2',
        layout === 'row' ? 'flex-row items-center' : 'flex-col',
      ]"
    >
      <div v-for="(entry, index) in fields" :key="entry.key" class="flex-1">
        <div
          :class="[
            'flex gap-2',
            layout === 'row' ? 'flex-col' : 'flex-row items-center',
          ]"
        >
          <div class="flex-1">
            <Dispatch
              v-for="(child, ci) in childElements"
              :key="ci"
              :uischema="child"
              :schema="itemSchema"
              :path-prefix="`${path}[${index}]`"
            />
          </div>
          <div v-if="showActions">
            <Btn
              v-if="fields.length > 1"
              :icon="IconEnum.Delete"
              :outline="true"
              @click="remove(index)"
            />
          </div>
        </div>
      </div>

      <div v-if="fields.length === 0" class="text-sm text-base-content/50">
        No data
      </div>
      <div v-if="showActions">
        <Btn :icon="IconEnum.Plus" :outline="true" @click="push({})"> Add </Btn>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFormArray } from '../../form-binding';
import type { JsonSchema, UISchemaElement } from '@jsonforms/core';
import { computed, inject } from 'vue';

import { Btn, IconEnum } from '@ghentcdh/crouton-ui-vue';

import Dispatch from '../../Dispatch.vue';
import { resolveSchema, scopeToPath } from '@crouton/frontend-core';

type UiWithScope = UISchemaElement & {
  scope: string;
  options?: Record<string, unknown>;
  _detail?: UISchemaElement;
  elements?: UISchemaElement[];
};

const props = defineProps<{
  uischema: UISchemaElement;
  schema: JsonSchema;
}>();

const parentPrefix = inject<string>('pathPrefix', '');
const ui = props.uischema as UiWithScope;
const scope = ui.scope;
const scopePath = scopeToPath(scope);
const path = parentPrefix ? `${parentPrefix}.${scopePath}` : scopePath;

const rootSchema = inject<JsonSchema>('rootSchema')!;
const arraySchema = resolveSchema(rootSchema, scope);
const itemSchema = (arraySchema as JsonSchema & { items?: JsonSchema })?.items ?? {};

const { fields, push, remove } = useFormArray(path);

// Auto-add first empty item
if (fields.value.length === 0) {
  push({});
}

const opts = (ui.options ?? {}) as Record<string, unknown>;
const layout = opts['layout'] ?? 'column';
const showActions = computed(() => !opts['hideActions']);

const detail = computed<UISchemaElement | undefined>(
  () => ui._detail ?? (opts['detail'] as UISchemaElement | undefined),
);

const childElements = computed<UISchemaElement[]>(() => {
  if (!detail.value) {
    return ui.elements ?? [];
  }
  // If detail is a layout type, dispatch it as-is (e.g. CollapseLayout)
  const type = detail.value.type;
  if (type && type !== 'Control') {
    return [detail.value];
  }
  return (detail.value as UiWithScope).elements ?? [detail.value];
});
</script>
