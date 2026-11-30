import { describe, expect, it } from 'vitest';

import { invalid } from '../../../testing/index';
import type { Resource } from '../resource/ResourceConfig.schema';
import type { SubResourceConfig } from '../resource/SubResource.schema';
import type { DataSourceAdapter } from './adapter';
import { WriteRepository } from './write.repository';

/** Regression: a child of parent B must not be updatable through parent A's route. */
describe('WriteRepository.updateChild parent scoping', () => {
  const calls: { where: Record<string, unknown> }[] = [];
  const client = {
    item: {
      update: async (args: { where: Record<string, unknown> }) => {
        calls.push(args);
        return { id: 'c1' };
      },
    },
  };
  const repo = new WriteRepository(
    invalid({}),
    invalid<DataSourceAdapter>({ kind: 'prisma', client }),
    invalid<Resource>({ name: 'parent' }),
  );
  const sub = (relationType?: string) =>
    invalid<SubResourceConfig>({
      childModel: 'item',
      childRoute: 'item',
      foreignKey: 'parentId',
      relationType,
      columns: {},
    });

  it('adds the parent FK from the route to the where clause', async () => {
    calls.length = 0;
    await repo.updateChild(sub(), 'c1', { label: 'x' }, { params: { id: 'pA' } });
    expect(calls[0].where).toEqual({ id: 'c1', parentId: 'pA' });
  });

  it('does not scope many-to-many children by FK', async () => {
    calls.length = 0;
    await repo.updateChild(sub('manyToMany'), 'c1', { label: 'x' }, { params: { id: 'pA' } });
    expect(calls[0].where).toEqual({ id: 'c1' });
  });
});
