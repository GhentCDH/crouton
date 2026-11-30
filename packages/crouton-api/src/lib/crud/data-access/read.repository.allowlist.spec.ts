import { describe, expect, it } from 'vitest';

import { assertFiltersAllowed, declaredFields, queryableFields } from './read.repository';

const columns = [{ id: 'id' }, { id: 'title' }, { id: 'period' }];

describe('default filter allow-list = declared columns', () => {
  it('derives the allow-list from columns + calculated columns', () => {
    expect(queryableFields({ columns, calculatedColumns: [{ id: 'count' }] })).toEqual([
      'id',
      'title',
      'period',
      'count',
    ]);
  });

  it('explicit operations.findAll.filter wins', () => {
    expect(queryableFields({ columns, filterAllowlist: ['title'] })).toEqual(['title']);
  });

  it('sort fields ignore the filter list: every declared column stays sortable', () => {
    expect(declaredFields({ columns, filterAllowlist: ['title'] })).toEqual(['id', 'title', 'period']);
  });

  it('no columns at all → no allow-list', () => {
    expect(queryableFields({})).toBeUndefined();
  });

  it('allows declared columns, json paths and the id field', () => {
    expect(() =>
      assertFiltersAllowed(['title:x:equals', 'period->from:2020:gte', 'pk:1:equals'], {
        columns,
        idField: 'pk',
      }),
    ).not.toThrow();
  });

  it('rejects undeclared model fields (e.g. a password hash)', () => {
    expect(() => assertFiltersAllowed(['passwordHash:a:startsWith'], { columns })).toThrow(
      'Filter field not allowed: passwordHash',
    );
  });

  it('rejects relation paths unless listed in full', () => {
    expect(() => assertFiltersAllowed(['title.secret:a:equals'], { columns })).toThrow(
      'Filter field not allowed: title.secret',
    );
    expect(() =>
      assertFiltersAllowed(['author.name:a:equals'], { columns, filterAllowlist: ['author.name'] }),
    ).not.toThrow();
  });
});
