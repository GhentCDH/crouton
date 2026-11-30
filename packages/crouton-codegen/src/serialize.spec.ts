import { describe, expect, it } from 'vitest';

import { CURRENT_RESOURCE_VERSION,
  RESOURCE_SCHEMA_URL,
  serializeResourceJson,
  withResourceHeader } from '@ghentcdh/crouton-core';


const base: Record<string, unknown> = {
  name: 'author',
  route: 'author',
  model: 'Author',
  tag: 'author',
  operations: {},
};

describe('withResourceHeader', () => {
  it('leads with $schema then schemaVersion (current)', () => {
    const out = withResourceHeader(base);
    const keys = Object.keys(out);
    expect(keys[0]).toBe('$schema');
    expect(keys[1]).toBe('schemaVersion');
    expect(out.$schema).toBe(RESOURCE_SCHEMA_URL);
    expect(out.schemaVersion).toBe(CURRENT_RESOURCE_VERSION);
  });

  it('re-stamps stale $schema/schemaVersion to current', () => {
    const out = withResourceHeader({
      ...base,
      $schema: 'https://old/v0/resource.schema.json',
      schemaVersion: 0,
    } as Record<string, unknown>);
    expect(out.$schema).toBe(RESOURCE_SCHEMA_URL);
    expect(out.schemaVersion).toBe(CURRENT_RESOURCE_VERSION);
  });

  it('sets draft from opts (new-resource default path)', () => {
    expect(withResourceHeader(base, { draft: true }).draft).toBe(true);
    expect(withResourceHeader(base, { draft: false }).draft).toBe(false);
  });

  it('preserves an existing draft when opts.draft is omitted (update path)', () => {
    expect(withResourceHeader({ ...base, draft: true } as Record<string, unknown>).draft).toBe(true);
    expect('draft' in withResourceHeader(base)).toBe(false); // none present → no key
  });
});

describe('serializeResourceJson', () => {
  it('is 2-space JSON with a trailing newline, $schema first', () => {
    const text = serializeResourceJson(withResourceHeader(base, { draft: true }));
    expect(text.endsWith('\n')).toBe(true);
    expect(text.startsWith('{\n  "$schema"')).toBe(true);
    expect((JSON.parse(text) as Record<string, unknown>)['schemaVersion']).toBe(CURRENT_RESOURCE_VERSION);
  });
});

describe('serializeSchemaTs', () => {
  it('emits a default re-export', async () => {
    const { serializeSchemaTs } = await import('./serialize');
    expect(serializeSchemaTs('AuthorSchema', '@np/generated/types')).toBe(
      'import { AuthorSchema } from \'@np/generated/types\';\n\nexport default AuthorSchema;\n',
    );
  });

  it('refuses values that would inject code', async () => {
    const { serializeSchemaTs } = await import('./serialize');
    expect(() => serializeSchemaTs('X } from "y"; evil(); import { Z', 'p')).toThrow();
    expect(() => serializeSchemaTs('X', 'p\'; evil(); \'')).toThrow();
    expect(() => serializeSchemaTs('X', 'p\nevil()')).toThrow();
  });
});
