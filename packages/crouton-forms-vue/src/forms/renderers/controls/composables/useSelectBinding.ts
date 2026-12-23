import type { ControlElement, JsonSchema } from '@jsonforms/core';
import { computed } from 'vue';

import type { AutocompleteAllOptions, ControlOptions, SelectOptions } from '@ghentcdh/crouton-core';

import type { CompatFieldContext } from '../../../form-binding';
import { useCustomControlBinding } from './useControlBinding';

const loadDisplayValue = (options: SelectOptions, value: unknown) => {
  // `displayValues` (full enum list) wins over `values` so a stored value that
  // sits outside a local restriction still resolves to its label.
  const values = options.displayValues ?? options.values;
  if (!values) return value;
  const valueKey = options.valueKey as string;
  const id = (value as Record<string, unknown>)?.[valueKey] ?? value;
  const findValue = values.find((o) => (o as Record<string, unknown>)[valueKey] === id);

  return findValue;
};

const useSelectInput =
  (...fields: string[]) =>
  (uischema: ControlElement, schema: JsonSchema, field: CompatFieldContext) => {
    const opts = (uischema.options ?? {}) as Record<string, unknown>;
    return computed(() => {
      const options = Object.fromEntries(
        fields.filter((f) => f in opts).map((f) => [f, opts[f]]),
      );

      if (!options.labelKey) options.labelKey = 'label';
      if (!options.valueKey) options.valueKey = 'value';

      options.displayValue = loadDisplayValue(
        (options as unknown) as SelectOptions,
        field.value.value,
      );

      return options;
    });
  };

/** @internal test seam — drift tests assert against these key lists. */
export const SELECT_OPTION_KEYS = [
  'options',
  'values',
  'displayValues',
  'uri',
  'resource',
  'dataField',
  'labelKey',
  'valueKey',
  'clearable',
  'storeValue',
] as const;

/** @internal test seam — drift tests assert against these key lists. */
export const AUTOCOMPLETE_OPTION_KEYS = [
  'options',
  'labelKey',
  'valueKey',
  'uri',
  'freeText',
  'enableCreate',
  'dataField',
  'skipAuth',
] as const;

export const useSelectBinding = useCustomControlBinding<ControlOptions<'select'>>({
  useProps: useSelectInput(...SELECT_OPTION_KEYS),
});

export const useAutocompleteBinding =
  useCustomControlBinding<AutocompleteAllOptions>({
    useProps: useSelectInput(...AUTOCOMPLETE_OPTION_KEYS),
  });
