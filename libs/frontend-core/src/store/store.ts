/** Minimal observable value. Bindings bridge it to their own reactivity (Vue ref, Angular signal). */
export type Store<T> = {
  get(): T;
  set(value: T): void;
  update(fn: (value: T) => T): void;
  /** Called on every change; returns an unsubscribe function. */
  subscribe(listener: (value: T) => void): () => void;
};

export const createStore = <T>(initial: T): Store<T> => {
  let value = initial;
  const listeners = new Set<(value: T) => void>();
  const set = (next: T) => {
    if (Object.is(next, value)) return;
    value = next;
    listeners.forEach((l) => l(value));
  };
  return {
    get: () => value,
    set,
    update: (fn) => set(fn(value)),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};
