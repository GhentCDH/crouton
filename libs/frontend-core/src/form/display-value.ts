import { createStore } from '../store/store';

export type DisplayValueSource = {
  fetchByValue?: ((value: unknown) => Promise<unknown>) | null;
  peekByValue?: ((value: unknown) => unknown) | null;
};

/**
 * Resolves the value an autocomplete renders.
 *
 * The underlying `Autocomplete` labels an object via `labelKey` but prints a
 * primitive verbatim, so a field storing only a scalar (`storeValue: true`)
 * would show a raw id when an existing record is edited. This resolves that
 * scalar back to its record for display only; the stored value stays
 * untouched.
 *
 * Bindings call `hydrate` whenever the value or the option source changes.
 */
export const createDisplayValue = (
  getValue: () => unknown,
  getSource: () => DisplayValueSource | null,
  getLabelKey: () => string | undefined,
  getValueKey: () => string | undefined,
) => {
  const displayValue = createStore<unknown>(getValue());

  const hydrateDisplayValue = async (val: unknown) => {
    const config = getSource();

    // Nothing to resolve: empty, or the full object is already stored.
    if (
      val === null ||
      val === undefined ||
      val === '' ||
      typeof val === 'object'
    ) {
      displayValue.set(val);
      return;
    }

    const labelKey = getLabelKey();
    const valueKey = getValueKey();
    const fetchFn = config?.fetchByValue;
    if (!fetchFn || !labelKey || labelKey === valueKey) {
      displayValue.set(val);
      return;
    }

    const cached = config.peekByValue?.(val);
    if (cached !== undefined) {
      displayValue.set(cached ?? val);
      return;
    }

    // Keep what is on screen while resolving, unless it shows something else.
    const current = displayValue.get() as Record<string, unknown> | null;
    const showsSameValue =
      !!current &&
      typeof current === 'object' &&
      !!valueKey &&
      current[valueKey] === val;
    if (!showsSameValue) displayValue.set(val);

    const record = await fetchFn(val);
    // The value changed while the request was in flight – drop the stale result.
    if (getValue() !== val) return;
    displayValue.set(record ?? val);
  };

  return { displayValue, hydrateDisplayValue };
};
