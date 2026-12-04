<template>
  <form
    :id="id"
    @submit.prevent="onSubmit"
    autocomplete="off"
    data-1p-ignore
    data-form-type="other"
  >
    <Dispatch :uischema="(uiSchema as unknown as import('@jsonforms/core').UISchemaElement)" :schema="schema" />
    <slot name="debug" :errors="errors" :current-values="currentValues" />
  </form>
</template>

<script setup lang="ts">
import { useForm } from 'vee-validate';
import {
  computed,
  nextTick,
  onMounted,
  provide,
  ref,
  toRaw,
  toRef,
  watch,
} from 'vue';
import type { JsonSchema } from '@jsonforms/core';
import { fromJSONSchema, z } from 'zod';

import {
  dropNullableFromRequired,
  enforceRequiredStringMinLength,
  makeOptionalPropertiesNullable,
} from '@ghentcdh/crouton-core';
import { myStyles } from '@ghentcdh/crouton-ui-vue';

import Dispatch from './Dispatch.vue';
import type { Data, SubmitFormEvent } from './FormComponent.properties';
import {
  JsonFormComponentEmits,
  JsonFormComponentProperties,
} from './FormComponent.properties';
import { registerZodErrorMap } from '@crouton/frontend-core';
import {
  ERROR_MODE_KEY,
  FORM_NULLABLE_KEY,
  FORM_READONLY_KEY,
  FORM_SUBMITTED_KEY,
} from './errorMode';
import { customRenderers } from './renderers';
import type { FormEventDispatch, FormEventPayload } from '../composables/useFormEvents';
import { provideFormEvents } from '../composables/useFormEvents';
import { provideHttpClient } from '../composables/useHttpClient';
import {
  collectUniqueFields,
  useUniqueCheckFn,
  withUniqueChecks,
} from '../composables/useUniqueValidator';

registerZodErrorMap();

const properties = defineProps(JsonFormComponentProperties);
const emits = defineEmits(JsonFormComponentEmits);

const cloneSchema = (schema: unknown): unknown => {
  try {
    return JSON.parse(JSON.stringify(schema)) as unknown;
  } catch {
    return schema;
  }
};

const patched = (() => {
  // API resources need optional properties made nullable; the standalone form
  // keeps the schema exactly as supplied.
  const source = properties.optionalPropertiesNullable
    ? cloneSchema(toRaw(properties.schema))
    : properties.schema;
  const withoutNullables = dropNullableFromRequired(source as JsonSchema);
  const normalized = properties.optionalPropertiesNullable
    ? makeOptionalPropertiesNullable(withoutNullables)
    : withoutNullables;
  return enforceRequiredStringMinLength(normalized);
})();
// Async "is this value already taken?" validation for columns declared unique.
// Layered onto the generated schema so it runs through vee-validate's standard
// validation path (field-level rules are unreliable under a form schema).
const uniqueFields = collectUniqueFields(properties.uiSchema);
const uniqueCheck = useUniqueCheckFn();
type FormValues = Record<string, unknown>;
const baseValidationSchema = ((): z.ZodType<FormValues> => {
  try {
    return fromJSONSchema(
      patched as unknown as Parameters<typeof fromJSONSchema>[0],
    ) as z.ZodType<FormValues>;
  } catch (e) {
    console.warn('[crouton] fromJSONSchema failed, falling back to z.any()', e);
    return z.any();
  }
})();
const validationSchema = withUniqueChecks(
  baseValidationSchema,
  uniqueFields,
  uniqueCheck,
  (properties.formData as Record<string, unknown> | undefined) ?? undefined,
);

const { values, errors, meta, setValues, validate, setFieldTouched } = useForm({
  validationSchema,
  initialValues: properties.formData as Record<string, unknown>,
});

/** Plain-object snapshot of the current values, exposed to the debug slot. */
const currentValues = computed(() => toRaw(values));

// Merge base renderers with any extras passed via prop.
// Extras come last so higher-ranked testers override the defaults.
provide(
  'renderers',
  properties.renderers?.length
    ? [...customRenderers, ...properties.renderers]
    : customRenderers,
);
provide('readonlyRenderers', properties.renderers ?? []);
provide('rootSchema', properties.schema);
provide('styles', myStyles);

const submitted = ref(false);
provide(ERROR_MODE_KEY, toRef(properties, 'errorMode'));
provide(FORM_SUBMITTED_KEY, submitted);
provide(FORM_READONLY_KEY, toRef(properties, 'readonly'));
provide(FORM_NULLABLE_KEY, toRef(properties, 'optionalPropertiesNullable'));

// Validate on mount to emit accurate initial validity state.
// When the initial data is already invalid (e.g. a pre-existing empty required
// field loaded from the server), mark those fields as touched so the error is
// visible immediately — the user needs to know what to fix before saving.
onMounted(async () => {
  const result = await validate();
  if (!result.valid && properties.validateOnMount) {
    for (const field of Object.keys(result.errors)) {
      setFieldTouched(field, true);
    }
  }
  emits('valid', result.valid);
});

provideFormEvents(((payload: FormEventPayload) => {
  emits('events', payload);
}) as FormEventDispatch);

if (properties.http) {
  provideHttpClient(properties.http);
}

// Prevents the values watcher from emitting 'change' during programmatic
// setValues calls, which would feed back into the formData prop and create
// an infinite update cycle.
let syncing = false;

// Sync external formData changes into vee-validate.
// Shallow watch (no `deep: true`) is intentional: vee-validate stores references
// to nested objects from the data passed to setValues, so a deep watcher would
// re-fire whenever vee-validate mutates those shared nested references internally
// — causing "Maximum recursive updates" on the second (and subsequent) refreshes.
// We only need to react when a wholly new formData object is assigned.
watch(
  () => properties.formData,
  () => {
    const newData = toRaw(properties.formData);
    if (!newData) return;
    if (JSON.stringify(newData) === JSON.stringify(toRaw(values))) return;
    syncing = true;
    setValues(newData as Record<string, unknown>);
    nextTick(() => {
      syncing = false;
    });
  },
);

// Emit changes when vee-validate values change
watch(
  values,
  (newValues) => {
    if (syncing) return;
    emits('change', toRaw(newValues) as Data);
  },
  { deep: true },
);

// meta.valid lags behind value changes: vee-validate validation is async, so
// `values` watcher reads a stale meta.valid before the promise resolves.
// Watch meta.valid directly so the parent always gets the settled validity.
watch(
  () => meta.value.valid,
  (isValid) => {
    if (!syncing) emits('valid', isValid);
  },
);

// Emit errors when they change
watch(
  errors,
  (newErrors) => {
    const errorList = Object.entries(newErrors)
      .filter(([, msg]) => !!msg)
      .map(([path, message]) => ({ path, message }));
    emits('errors', errorList);
  },
  { deep: true },
);

const onSubmit = () => {
  submitted.value = true;
  emits('submit', {
    data: toRaw(values) as Data,
    valid: meta.value.valid,
  } as SubmitFormEvent);
};

const markSubmitted = () => {
  submitted.value = true;
};

/** Returns a plain-object snapshot of the current vee-validate values. */
const getCurrentValues = (): Data => toRaw(values) as Data;

defineExpose({ markSubmitted, getCurrentValues, validate });
</script>
