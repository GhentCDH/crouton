/** Shape of the frontend-generated login `state` (base64url, 128+ bits). */
const LOGIN_STATE_RE = /^[A-Za-z0-9_-]{22,128}$/;

/** The login `state` from a query param, or undefined when absent/malformed. */
export const loginState = (value: unknown): string | undefined =>
  typeof value === 'string' && LOGIN_STATE_RE.test(value) ? value : undefined;

/**
 * Stateless state store for passport-openidconnect, whose default store needs
 * express-session. Crouton binds the login to the browser instead: the
 * frontend generates `state`, the backend echoes it into the callback
 * fragment, and the frontend only adopts a token whose `state` it issued.
 */
export const echoStateStore = {
  store: (
    _req: unknown,
    _ctx: unknown,
    appState: unknown,
    _meta: unknown,
    cb: (err: Error | null, handle?: string) => void,
  ): void => {
    const state = loginState(appState);
    if (state) cb(null, state);
    else cb(new Error('Missing or invalid login state.'));
  },
  verify: (
    _req: unknown,
    handle: string,
    cb: (err: Error | null, ctx: object | false, state?: string) => void,
  ): void => {
    if (loginState(handle)) cb(null, {}, handle);
    else cb(null, false);
  },
};
