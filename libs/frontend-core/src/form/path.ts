/**
 * Form paths use the vee-validate style the renderers already build:
 * `a.b`, `items[0].name`.
 */
const segments = (path: string): (string | number)[] =>
  path
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .filter((s) => s !== '')
    .map((s) => (/^\d+$/.test(s) ? Number(s) : s));

/** Zod issue path → form path (`['items', 0, 'name']` → `items[0].name`). */
export const toFormPath = (path: readonly PropertyKey[]): string =>
  path.reduce<string>((acc, key) => {
    if (typeof key === 'number') return `${acc}[${key}]`;
    return acc ? `${acc}.${String(key)}` : String(key);
  }, '');

export const getAtPath = (source: unknown, path: string): unknown =>
  segments(path).reduce<unknown>(
    (acc, key) => (acc !== null && typeof acc === 'object' ? (acc as Record<PropertyKey, unknown>)[key] : undefined),
    source,
  );

/**
 * Immutable set: copies every object on the path. Missing parents are created
 * (array for a numeric key). A primitive in the way leaves `source` unchanged.
 */
export const setAtPath = <T>(source: T, path: string, value: unknown): T => {
  const [head, ...rest] = segments(path);
  if (head === undefined) return value as T;
  if (source !== null && source !== undefined && typeof source !== 'object') {
    console.warn(`[crouton] cannot set "${path}": parent value is a primitive`);
    return source;
  }
  const current = (source ?? (typeof head === 'number' ? [] : {})) as Record<PropertyKey, unknown>;
  const childPath = toFormPath(rest);
  const next = childPath ? setAtPath(current[head], childPath, value) : value;
  if (Object.is(next, current[head])) return source;
  const copy = (Array.isArray(current) ? [...current] : { ...current }) as Record<PropertyKey, unknown>;
  copy[head] = next;
  return copy as T;
};
