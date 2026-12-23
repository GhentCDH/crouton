import { type DisplayValueSource, createDisplayValue } from '@crouton/frontend-core';
import { type MaybeRefOrGetter, type Ref, ref, toValue, watch } from 'vue';

/**
 * Vue view of `createDisplayValue`: resolves a stored scalar back to its record
 * for display. Shared by the JSON-forms autocomplete renderer and the relation
 * autocomplete in crouton-vue.
 */
export const useAutocompleteDisplayValue = (
  value: MaybeRefOrGetter<unknown>,
  fetchOptions: Ref<DisplayValueSource | null>,
  getLabelKey: () => string | undefined,
  getValueKey: () => string | undefined,
) => {
  const { displayValue: store, hydrateDisplayValue } = createDisplayValue(
    () => toValue(value),
    () => fetchOptions.value,
    getLabelKey,
    getValueKey,
  );
  const displayValue = ref<unknown>(store.get());
  store.subscribe((v) => {
    displayValue.value = v;
  });

  watch(
    [() => toValue(value), fetchOptions],
    ([val]) => hydrateDisplayValue(val),
    { immediate: true },
  );

  return { displayValue, hydrateDisplayValue };
};
