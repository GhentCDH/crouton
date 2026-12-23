import type { z } from 'zod';

import { type Store, createStore } from '../store/store';
import { getAtPath, setAtPath, toFormPath } from './path';

type Values = Record<string, unknown>;
/** First error message per form path (`items[0].name`). */
export type FormErrors = Record<string, string>;
export type FormValidationResult = { valid: boolean; errors: FormErrors };

export type FormControllerOptions = {
  schema: z.ZodType;
  initialValues?: Values;
};

export type FormController = {
  values: Store<Values>;
  errors: Store<FormErrors>;
  valid: Store<boolean>;
  /** Paths the user has left (blur) or that were marked touched. */
  touched: Store<ReadonlySet<string>>;
  /** Paths whose change started a validation that has not settled yet. */
  pending: Store<ReadonlySet<string>>;
  getValue: (path: string) => unknown;
  setValue: (path: string, value: unknown) => void;
  /** Replace all values (external data sync). Initial values are kept, so dirty state survives. */
  setValues: (values: Values) => void;
  touch: (path: string, touched?: boolean) => void;
  /** Value differs from the initial value. */
  isDirty: (path: string) => boolean;
  validate: () => Promise<FormValidationResult>;
};

const clone = <T>(value: T): T => (value === undefined ? value : structuredClone(value));
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const collectErrors = (issues: readonly z.core.$ZodIssue[]): FormErrors => {
  const errors: FormErrors = {};
  for (const issue of issues) {
    const path = toFormPath(issue.path);
    if (!(path in errors)) errors[path] = issue.message;
  }
  return errors;
};

/**
 * Framework-free form state: values, Zod validation, touched/dirty/pending.
 * Every change re-validates the whole form; a newer run supersedes an older one.
 */
export const createFormController = ({ schema, initialValues = {} }: FormControllerOptions): FormController => {
  const initial = clone(initialValues);
  const values = createStore<Values>(clone(initialValues));
  const errors = createStore<FormErrors>({});
  const valid = createStore(true);
  const touched = createStore<ReadonlySet<string>>(new Set());
  const pending = createStore<ReadonlySet<string>>(new Set());
  let run = 0;

  const validate = async (changed?: string): Promise<FormValidationResult> => {
    const token = ++run;
    if (changed !== undefined) pending.set(new Set([...pending.get(), changed]));
    const result = await schema.safeParseAsync(values.get());
    const next: FormValidationResult = result.success
      ? { valid: true, errors: {} }
      : { valid: false, errors: collectErrors(result.error.issues) };
    if (token === run) {
      if (!same(next.errors, errors.get())) errors.set(next.errors);
      valid.set(next.valid);
      if (pending.get().size) pending.set(new Set());
    }
    return next;
  };

  return {
    values,
    errors,
    valid,
    touched,
    pending,
    getValue: (path) => getAtPath(values.get(), path),
    setValue: (path, value) => {
      const next = setAtPath(values.get(), path, value);
      if (next === values.get()) return;
      values.set(next);
      void validate(path);
    },
    setValues: (next) => {
      values.set(clone(next));
      void validate();
    },
    touch: (path, isTouched = true) => {
      const current = touched.get();
      if (current.has(path) === isTouched) return;
      const next = new Set(current);
      if (isTouched) next.add(path);
      else next.delete(path);
      touched.set(next);
    },
    isDirty: (path) => !same(getAtPath(values.get(), path), getAtPath(initial, path)),
    validate: () => validate(),
  };
};
