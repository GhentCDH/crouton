/** URL schemes a schema-driven link may use. Everything else (javascript:, data:, vbscript:, …) is rejected. */
export const SAFE_URL_SCHEMES = ['http', 'https', 'mailto', 'tel'] as const;

/**
 * True when `url` is relative (path, `?query`, `#hash`, `{placeholder}`) or uses an
 * allowed scheme. Browsers ignore tabs/newlines/control chars inside URLs
 * (`java\tscript:`), so those are stripped before the scheme is read.
 */
export const isSafeUrl = (url: unknown): boolean => {
  if (typeof url !== 'string') return false;
  // eslint-disable-next-line no-control-regex
  const cleaned = url.replace(/[\u0000- \u007f]/g, '');
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(cleaned)?.[1]?.toLowerCase();
  return !scheme || (SAFE_URL_SCHEMES as readonly string[]).includes(scheme);
};
