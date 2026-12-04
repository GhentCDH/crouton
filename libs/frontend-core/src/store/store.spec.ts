import { describe, expect, it, vi } from 'vitest';

import { createStore } from './store';

describe('createStore', () => {
  it('notifies subscribers on change only, until unsubscribed', () => {
    const store = createStore(1);
    const listener = vi.fn();
    const off = store.subscribe(listener);

    store.set(1);
    store.update((v) => v + 1);
    expect(store.get()).toBe(2);
    expect(listener).toHaveBeenCalledExactlyOnceWith(2);

    off();
    store.set(3);
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
