import type { ResourceApiInstance } from '@crouton/frontend-core';
import { describe, expect, it, vi } from 'vitest';

import type { ResourceDefinition } from '@ghentcdh/crouton-core';

import { Resource } from './resource';

const formDef = (options: Record<string, unknown> = {}) =>
  ({ schemas: { table: { ui: { type: 'Table', options } } } }) as unknown as ResourceDefinition;

const api = () => ({ loadData: vi.fn(async () => ({ data: [], request: {} })) }) as unknown as ResourceApiInstance;

describe('Resource.sortTo', () => {
  it('sorts in an explicit direction', () => {
    const onRequest = vi.fn();
    const resource = new Resource(formDef(), api(), {}, onRequest, false);
    resource.sortTo('title', 'desc');
    expect(onRequest).toHaveBeenLastCalledWith(expect.objectContaining({ sort: 'title', sortDir: 'desc' }));
  });

  it('restores the table default sort on null', () => {
    const onRequest = vi.fn();
    const resource = new Resource(formDef({ defaultSortId: 'year', defaultSortDir: 'desc' }), api(), {}, onRequest, false);
    resource.sortTo('title', 'asc');
    resource.sortTo('title', null);
    expect(onRequest).toHaveBeenLastCalledWith(expect.objectContaining({ sort: 'year', sortDir: 'desc' }));
  });

  it('falls back to id asc without a table default', () => {
    const onRequest = vi.fn();
    const resource = new Resource(formDef(), api(), { sort: 'title', sortDir: 'desc' }, onRequest, false);
    resource.sortTo('title', null);
    expect(onRequest).toHaveBeenLastCalledWith(expect.objectContaining({ sort: 'id', sortDir: 'asc' }));
  });
});

describe('Resource.filters', () => {
  it('follows updateFilters', () => {
    const resource = new Resource(formDef(), api(), { filter: ['title:x:contains'] }, vi.fn(), false);
    expect(resource.filters.value).toEqual(['title:x:contains']);
    resource.updateFilters(['year:1:gt']);
    expect(resource.filters.value).toEqual(['year:1:gt']);
  });
});
