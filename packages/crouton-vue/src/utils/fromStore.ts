import type { Store } from '@crouton/frontend-core';
import { type ShallowRef, shallowRef } from 'vue';


/**
 * Read-only Vue ref that follows a core store. Lives as long as the store
 * (no unsubscribe: both are owned by the same controller instance).
 */
export const fromStore = <T>(store: Store<T>): Readonly<ShallowRef<T>> => {
  const r = shallowRef(store.get());
  store.subscribe((v) => {
    r.value = v;
  });
  return r;
};
