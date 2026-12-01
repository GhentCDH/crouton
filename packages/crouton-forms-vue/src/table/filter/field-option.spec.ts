import { describe, expect, it } from 'vitest';

import { filterToString, parseListValue, stringToFilter } from '@ghentcdh/crouton-core';

import { fieldsFromFilterSchema, replaceFieldFilters } from './field-option';

describe('replaceFieldFilters', () => {
  it('replaces filters on one field and keeps the others', () => {
    const filters = ['title:foo:contains', 'year:2000:gt', 'year:2010:lt'];
    expect(replaceFieldFilters(filters, 'year', ['year:2005:equals'])).toEqual([
      'title:foo:contains',
      'year:2005:equals',
    ]);
  });

  it('clears a field when next is empty', () => {
    expect(replaceFieldFilters(['title:foo:contains', 'year:1:gt'], 'title', [])).toEqual(['year:1:gt']);
  });
});

describe('in filter', () => {
  it('round-trips a JSON list value through the wire format', () => {
    const wire = filterToString({ key: 'status', operator: 'in', value: JSON.stringify(['DRAFT', 'PUBLISHED']) });
    const parsed = stringToFilter(wire);
    expect(parsed.key).toBe('status');
    expect(parsed.operator).toBe('in');
    expect(parseListValue(parsed.value)).toEqual(['DRAFT', 'PUBLISHED']);
  });
});

describe('fieldsFromFilterSchema', () => {
  it('maps schema properties to field options', () => {
    const fields = fieldsFromFilterSchema({
      properties: {
        year: { type: 'integer', title: 'Year' },
        status: { 'x-field-type': 'enum', 'x-values': [{ value: 'A', label: 'A' }] },
      },
    });
    expect(fields).toEqual([
      { value: 'year', label: 'Year', type: 'number', values: undefined },
      { value: 'status', label: 'status', type: 'enum', values: [{ value: 'A', label: 'A' }] },
    ]);
  });
});
