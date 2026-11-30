import { beforeEach, describe, expect, it, vi } from 'vitest';

const store = new Map<string, string>();
vi.stubGlobal('window', {
  sessionStorage: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
  },
  localStorage: { getItem: () => null, setItem: () => undefined, removeItem: () => undefined },
});

const { consumeLoginState } = await import('./use-auth');

describe('consumeLoginState (login CSRF binding)', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('accepts the state this tab stored, once', () => {
    window.sessionStorage.setItem('crouton.auth.state', 'abc');
    expect(consumeLoginState('abc')).toBe(true);
    expect(consumeLoginState('abc')).toBe(false);
  });

  it('rejects a callback this tab did not start', () => {
    expect(consumeLoginState('attacker')).toBe(false);
    expect(consumeLoginState(null)).toBe(false);
  });

  it('rejects a mismatching state', () => {
    window.sessionStorage.setItem('crouton.auth.state', 'abc');
    expect(consumeLoginState('xyz')).toBe(false);
  });
});
