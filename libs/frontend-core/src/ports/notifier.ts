/** User notifications (toasts). The binding passes its implementation via `configureNotifier`. */
export type Notifier = {
  info: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  success: (message: string) => void;
};

const noop = () => undefined;

// Until a binding configures one: problems go to the console, the rest is dropped.
let notifier: Notifier = {
  info: noop,
  success: noop,
  warning: (m) => console.warn(m),
  error: (m) => console.error(m),
};

export const configureNotifier = (n: Notifier) => {
  notifier = n;
};

export const getNotifier = (): Notifier => notifier;
