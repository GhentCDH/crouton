import { type FormController, type FormErrors, getAtPath } from '@crouton/frontend-core';
import {
  type ComputedRef,
  type InjectionKey,
  type Ref,
  type WritableComputedRef,
  computed,
  inject,
  onScopeDispose,
  provide,
  reactive,
  shallowRef,
} from 'vue';

type Values = Record<string, unknown>;

/** Reactive view of one form controller, created once per form. */
type FormBinding = {
  controller: FormController;
  /** Live values object: always the current state, deep-reactive, never mutate it. */
  values: Values;
  errors: Readonly<Ref<FormErrors>>;
  valid: Readonly<Ref<boolean>>;
  touched: Readonly<Ref<ReadonlySet<string>>>;
  pending: Readonly<Ref<ReadonlySet<string>>>;
};

const FORM_KEY: InjectionKey<FormBinding> = Symbol('crouton:form');

const mirror = <T>(store: { get(): T; subscribe(l: (v: T) => void): () => void }) => {
  const r = shallowRef(store.get());
  onScopeDispose(store.subscribe((v) => (r.value = v)));
  return r;
};

/** Mount a form controller for all descendant renderers. Call in the form's setup. */
export const provideForm = (controller: FormController): FormBinding => {
  const values = reactive<Values>({ ...controller.values.get() });
  onScopeDispose(
    controller.values.subscribe((next) => {
      for (const key of Object.keys(values)) if (!(key in next)) delete values[key];
      for (const [key, v] of Object.entries(next)) if (!Object.is(values[key], v)) values[key] = v;
    }),
  );
  const binding: FormBinding = {
    controller,
    values,
    errors: mirror(controller.errors),
    valid: mirror(controller.valid),
    touched: mirror(controller.touched),
    pending: mirror(controller.pending),
  };
  provide(FORM_KEY, binding);
  return binding;
};

const useBinding = (): FormBinding => {
  const binding = inject(FORM_KEY, null);
  if (!binding) throw new Error('[crouton] form renderer used outside a crouton form (no provideForm()).');
  return binding;
};

/**
 * Current form values (live, deep-reactive). Read only: write through `useFormField(path).value`.
 * Empty outside a form (e.g. a layout rendered in a plain view).
 */
export const useFormValues = (): Values => inject(FORM_KEY, null)?.values ?? {};

/** Errors by form path (`items[0].name`). Empty outside a form. */
export const useFormErrors = (): Readonly<Ref<FormErrors>> => inject(FORM_KEY, null)?.errors ?? shallowRef({});

export type FormField<T = unknown> = {
  path: string;
  value: WritableComputedRef<T>;
  error: ComputedRef<string | undefined>;
  touched: ComputedRef<boolean>;
  dirty: ComputedRef<boolean>;
  /** A validation started by this field is still running (e.g. async unique check). */
  pending: ComputedRef<boolean>;
  touch: (touched?: boolean) => void;
};

/** One field of the surrounding form. Has no side effects: reading a field does not register it. */
export const useFormField = <T = unknown>(path: string): FormField<T> => {
  const { controller, values, errors, touched, pending } = useBinding();
  return {
    path,
    value: computed({
      get: () => getAtPath(values, path) as T,
      set: (v) => controller.setValue(path, v),
    }),
    error: computed(() => errors.value[path]),
    touched: computed(() => touched.value.has(path)),
    dirty: computed(() => {
      void getAtPath(values, path);
      return controller.isDirty(path);
    }),
    pending: computed(() => pending.value.has(path)),
    touch: (isTouched = true) => controller.touch(path, isTouched),
  };
};

/** Array field with stable row keys for `v-for`. */
export const useFormArray = (path: string) => {
  const field = useFormField<unknown[] | undefined>(path);
  let keys: number[] = [];
  let nextKey = 0;
  const fields = computed(() => {
    const length = field.value.value?.length ?? 0;
    while (keys.length < length) keys.push(nextKey++);
    keys = keys.slice(0, length);
    return keys.map((key) => ({ key }));
  });
  return {
    fields,
    push: (item: unknown) => {
      field.value.value = [...(field.value.value ?? []), item];
    },
    remove: (index: number) => {
      keys.splice(index, 1);
      field.value.value = (field.value.value ?? []).filter((_, i) => i !== index);
    },
  };
};

/**
 * @deprecated vee-validate-shaped field, kept so custom renderers written for
 * crouton < 0.3 (`useCustomProps`, `setDefaultValue`) keep working. Use `FormField`.
 */
export type CompatFieldContext<T = unknown> = {
  name: string;
  value: Ref<T>;
  errorMessage: Readonly<Ref<string | undefined>>;
  meta: { readonly touched: boolean; readonly dirty: boolean; readonly pending: boolean; readonly valid: boolean };
  setValue: (value: T) => void;
  setTouched: (touched: boolean) => void;
  handleChange: (value: unknown) => void;
  handleBlur: (event?: Event) => void;
};

/** Wrap a `FormField` in the deprecated vee-validate shape. */
export const toFieldContext = <T>(field: FormField<T>): CompatFieldContext<T> => ({
  name: field.path,
  value: field.value as Ref<T>,
  errorMessage: field.error,
  meta: reactive({
    touched: field.touched,
    dirty: field.dirty,
    pending: field.pending,
    valid: computed(() => !field.error.value),
  }),
  setValue: (v) => {
    field.value.value = v;
  },
  setTouched: (t) => field.touch(t),
  handleChange: (v) => {
    field.value.value = v as T;
  },
  handleBlur: () => field.touch(),
});
