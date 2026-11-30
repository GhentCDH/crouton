import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';

import type { JsonColumn } from '@ghentcdh/crouton-core';

import { invalid } from '../../testing/index';
import { childWriteBody } from './operations/child-write-body';
import type { SubResourceConfig } from './resource/SubResource.schema';
import { WritableFieldsPipe, pickWritableFields } from './writable-fields';

const columns = invalid<JsonColumn[]>([
  { id: 'id', idField: true },
  { id: 'title' },
  { id: 'createdBy', creatable: false, updatable: false },
  { id: 'score', computed: { sql: 'select 1' } },
  { id: 'authorId' },
]);

describe('pickWritableFields', () => {
  it('drops undeclared, computed and non-creatable keys on create', () => {
    expect(
      pickWritableFields(columns, { id: 'x', title: 't', createdBy: 'me', score: 9, isAdmin: true }, 'create'),
    ).toEqual({ id: 'x', title: 't' });
  });

  it('drops the id and non-updatable keys on update', () => {
    expect(pickWritableFields(columns, { id: 'x', title: 't', createdBy: 'me' }, 'update')).toEqual({
      title: 't',
    });
  });

  it('rejects non-object bodies', () => {
    expect(() => pickWritableFields(columns, [1], 'create')).toThrow(BadRequestException);
    expect(() => new WritableFieldsPipe(columns, 'create').transform('x')).toThrow(BadRequestException);
  });

  it('only applies drop when no columns are known', () => {
    expect(pickWritableFields(undefined, { a: 1, b: 2 }, 'create', { drop: ['b'] })).toEqual({ a: 1 });
  });
});

describe('childWriteBody', () => {
  const sub = invalid<SubResourceConfig>({
    foreignKey: 'authorId',
    columns,
    childInclude: ['categories'],
  });

  it('passes many-to-many connect bodies through unchanged', () => {
    const m2m = invalid<SubResourceConfig>({ foreignKey: 'bookId', columns, relationType: 'manyToMany' });
    expect(childWriteBody(m2m, { value: { id: 'c1' } }, 'create')).toEqual({ value: { id: 'c1' } });
    expect(childWriteBody(m2m, 'c1', 'create')).toBe('c1');
  });

  it('never lets the client set the parent FK', () => {
    expect(childWriteBody(sub, { title: 't', authorId: 'other' }, 'create')).toEqual({ title: 't' });
  });

  it('keeps included relation writes', () => {
    const categories = { connect: [{ id: 'c1' }] };
    expect(childWriteBody(sub, { title: 't', categories, id: 'z' }, 'update')).toEqual({
      title: 't',
      categories,
    });
  });
});
