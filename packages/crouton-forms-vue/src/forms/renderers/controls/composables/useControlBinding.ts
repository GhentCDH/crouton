import { scopeToPath } from '@crouton/frontend-core';
import type { ControlElement, JsonSchema } from '@jsonforms/core';
import type { Ref } from 'vue';
import { computed, inject, onScopeDispose, ref, watch } from 'vue';

import type { ControlOption } from '@ghentcdh/crouton-core';

import { FORM_NULLABLE_KEY } from '../../../errorMode';
import { type CompatFieldContext, type FormField, toFieldContext, useFormField, useFormValues } from '../../../form-binding';
import type { UseInputOptions } from './useInput';
import { useInputProps } from './useInput';

export type useCustomProps = (
  uischema: ControlElement,
  schema: JsonSchema,
  field: CompatFieldContext,
  options: Record<string, unknown>,
) => Ref<unknown>;

interface ResolvedControlOptions {
  useProps?: useCustomProps;
  setDefaultValue?: (field: CompatFieldContext) => void;
}

/**
 * Resolve the form field, input props and custom props for a control.
 * Shared by the editable (`useControlBinding`) and readonly
 * (`useReadonlyControlBinding`) paths so the path/custom-prop plumbing exists
 * exactly once.
 */
export const useResolvedControl = (
  uischema: ControlElement,
  schema: JsonSchema,
  options: UseInputOptions = {},
  {
    useProps,
    setDefaultValue,
  }: ResolvedControlOptions = {},
) => {
  const formValues = useFormValues();
  const pathPrefix = inject<string>('pathPrefix', '');
  const scopePath = scopeToPath(uischema.scope);
  const path = pathPrefix ? `${pathPrefix}.${scopePath}` : scopePath;

  const formField = useFormField(path);
  const field = toFieldContext(formField);
  setDefaultValue?.(field);
  const wrapper = useInputProps(uischema, schema, field, options);
  const customWrapper = useProps?.(uischema, schema, field, options as Record<string, unknown>) ?? {
    value: {},
  };

  return {
    formValues,
    formField,
    field,
    path,
    wrapper: computed(() => ({ ...wrapper.value, ...(customWrapper.value as Record<string, unknown>) })),
    appliedOptions: computed(() => uischema.options ?? {}),
  };
};

export const useCustomControlBinding = <
  CONTROL_OPTION extends object = ControlOption,
>({
  useProps,
  setDefaultValue,
}: {
  useProps?: useCustomProps;
  additionalProps?: useCustomProps;
  setDefaultValue?: (field: CompatFieldContext) => void;
} = {}) => {
  return (uischema: ControlElement, schema: JsonSchema, options = {}) => {
    const { formValues, formField, field, wrapper } = useResolvedControl(
      uischema,
      schema,
      options,
      { useProps, setDefaultValue },
    );

    const nullable = inject(FORM_NULLABLE_KEY, ref(false));
    const onBlur = () => formField.touch();
    // Values validate on every write; kept for renderers that still call it.
    const onChange = () => undefined;

    return {
      formValues,
      uischema,
      schema,
      wrapper,
      value: field.value,
      /** @deprecated vee-validate-shaped view of `formField`. */
      field,
      formField,
      onBlur,
      onChange,
      /** Value to store for "cleared": `null` in API-backed (nullable) forms, else `undefined`. */
      emptyValue: () => (nullable.value ? null : undefined),
      isValidating: useSlowPending(formField),
      appliedOptions: computed(
        () => (uischema.options ?? {}) as CONTROL_OPTION,
      ),
    };
  };
};

export const useControlBinding = (
  uischema: ControlElement,
  schema: JsonSchema,
  options: UseInputOptions = {},
) => {
  return useCustomControlBinding()(uischema, schema, options);
};

// Every change marks the field pending, even when validation resolves within a
// tick. Only report it once it lasts long enough to be a real async check
// (e.g. unique), so the "Checking…" hint does not flash on every keystroke.
const SLOW_PENDING_MS = 300;
const useSlowPending = (field: FormField) => {
  const slow = ref(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(
    () => field.pending.value,
    (pending) => {
      clearTimeout(timer);
      if (!pending) slow.value = false;
      else timer = setTimeout(() => (slow.value = true), SLOW_PENDING_MS);
    },
  );
  onScopeDispose(() => clearTimeout(timer));
  return slow;
};
