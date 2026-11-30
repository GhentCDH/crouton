<!-- src/forms/fields/TextControl.vue -->
<script setup lang="ts">
import type { ControlElement, JsonSchema } from '@jsonforms/core';

import type { ControlOptions } from '@ghentcdh/crouton-core';
import { Input } from '@ghentcdh/crouton-ui-vue';

import { useCustomControlBinding } from './composables/useControlBinding';

const props = defineProps<{ uischema: ControlElement; schema: JsonSchema }>();

const { wrapper, value, onBlur, onChange, isValidating, appliedOptions } =
  useCustomControlBinding<ControlOptions<'string'>>()(props.uischema, props.schema);
</script>

<template>
  <!-- Pending hint uses the wrapper's fixed-height message line, so it never shifts the layout. -->
  <Input
    v-bind="wrapper"
    :description="isValidating ? 'Checking availability…' : wrapper.description"
    v-model="value"
    :clearable="appliedOptions.clearable ?? false"
    @blur="onBlur"
    @change="onChange"
    @clear="onChange"
  />
</template>
