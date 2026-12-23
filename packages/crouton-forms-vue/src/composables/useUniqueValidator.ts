import type { UniqueCheckFn } from '@crouton/frontend-core';
import { type InjectionKey, inject, provide } from 'vue';

const UNIQUE_CHECK_KEY: InjectionKey<UniqueCheckFn | null> = Symbol(
  'crouton:unique-check',
);

/** Provide the uniqueness check to all descendant form controls. */
export const provideUniqueCheck = (fn: UniqueCheckFn | null): void => {
  provide(UNIQUE_CHECK_KEY, fn);
};

/** Inject the uniqueness check, or `null` when the host didn't provide one. */
export const useUniqueCheckFn = (): UniqueCheckFn | null =>
  inject(UNIQUE_CHECK_KEY, null);
