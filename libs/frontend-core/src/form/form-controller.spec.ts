import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { createFormController } from './form-controller';
import { getAtPath, setAtPath, toFormPath } from './path';

describe('path helpers', () => {
  it('reads and writes nested and array paths immutably', () => {
    const src = { a: { b: 1 }, items: [{ name: 'x' }] };
    expect(getAtPath(src, 'items[0].name')).toBe('x');
    const next = setAtPath(src, 'items[0].name', 'y');
    expect(getAtPath(next, 'items[0].name')).toBe('y');
    expect(src.items[0].name).toBe('x');
    expect(next.a).toBe(src.a);
  });

  it('creates missing parents and refuses to write through a primitive', () => {
    expect(setAtPath({}, 'list[1].x', 2)).toEqual({ list: [undefined, { x: 2 }] });
    const src = { a: 'text' };
    expect(setAtPath(src, 'a.b', 1)).toBe(src);
  });

  it('formats zod issue paths', () => {
    expect(toFormPath(['items', 0, 'name'])).toBe('items[0].name');
  });
});

const schema = z.object({
  title: z.string().min(1, 'Required'),
  tags: z.array(z.object({ name: z.string().min(2, 'Too short') })).optional(),
});

describe('createFormController', () => {
  it('validates on change and keys errors by form path', async () => {
    const form = createFormController({ schema, initialValues: { title: 'a' } });
    expect((await form.validate()).valid).toBe(true);

    form.setValue('tags', [{ name: 'x' }]);
    form.setValue('title', '');
    const result = await form.validate();
    expect(result.valid).toBe(false);
    expect(form.errors.get()).toEqual({ title: 'Required', 'tags[0].name': 'Too short' });
    expect(form.valid.get()).toBe(false);
  });

  it('tracks dirty against the initial values, also after setValues', () => {
    const form = createFormController({ schema, initialValues: { title: 'a' } });
    expect(form.isDirty('title')).toBe(false);
    form.setValues({ title: 'b' });
    expect(form.isDirty('title')).toBe(true);
    form.setValue('title', 'a');
    expect(form.isDirty('title')).toBe(false);
  });

  it('marks the changed path pending until the latest run settles', async () => {
    const resolvers: ((ok: boolean) => void)[] = [];
    const slow = z.object({ title: z.string() }).refine(() => new Promise<boolean>((r) => resolvers.push(r)));
    const form = createFormController({ schema: slow });
    form.setValue('title', 'x');
    expect([...form.pending.get()]).toEqual(['title']);
    resolvers.forEach((r) => r(true));
    await new Promise((r) => setTimeout(r));
    expect(form.pending.get().size).toBe(0);
  });

  it('ignores a stale validation result', async () => {
    const resolvers: ((ok: boolean) => void)[] = [];
    const slow = z.object({ title: z.string() }).refine(
      () => new Promise<boolean>((r) => resolvers.push(r)),
      { message: 'taken', path: ['title'] },
    );
    const form = createFormController({ schema: slow });
    form.setValue('title', 'old');
    form.setValue('title', 'new');
    resolvers[1](true);
    await new Promise((r) => setTimeout(r));
    resolvers[0](false);
    await new Promise((r) => setTimeout(r));
    expect(form.errors.get()).toEqual({});
    expect(form.valid.get()).toBe(true);
  });

  it('touch is idempotent', () => {
    const form = createFormController({ schema });
    const before = form.touched.get();
    form.touch('title', false);
    expect(form.touched.get()).toBe(before);
    form.touch('title');
    expect(form.touched.get().has('title')).toBe(true);
  });
});
