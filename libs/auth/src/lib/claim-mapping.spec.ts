import { describe, expect, it } from 'vitest';

import { isAllowedDomain, mapClaims } from './claim-mapping';
import type { AuthProviderConfig } from './schema';

const kcConfig: AuthProviderConfig = { name: 'kc', provider: 'keycloak' };
const googleConfig: AuthProviderConfig = { name: 'g', provider: 'google' };

describe('mapClaims', () => {
  it('maps sub → id, email, name', () => {
    const user = mapClaims({ sub: 'u1', email: 'a@b.com', name: 'Alice' }, kcConfig, 'roles', 'kc');
    expect(user).toMatchObject({ id: 'u1', email: 'a@b.com', name: 'Alice', provider: 'kc' });
  });

  it('id is empty string when sub missing', () => {
    expect(mapClaims({}, kcConfig, 'roles', 'kc').id).toBe('');
  });

  it('email and name undefined when absent', () => {
    const user = mapClaims({ sub: 'u1' }, kcConfig, 'roles', 'kc');
    expect(user.email).toBeUndefined();
    expect(user.name).toBeUndefined();
  });

  it('extracts roles from flat claim', () => {
    const user = mapClaims({ sub: 'u1', roles: ['admin', 'editor'] }, kcConfig, 'roles', 'kc');
    expect(user.roles).toEqual(['admin', 'editor']);
  });

  it('extracts roles from nested Keycloak claim', () => {
    const user = mapClaims(
      { sub: 'u1', realm_access: { roles: ['admin'] } },
      kcConfig,
      'realm_access.roles',
      'kc',
    );
    expect(user.roles).toEqual(['admin']);
  });

  it('ignores non-array role claim', () => {
    const user = mapClaims({ sub: 'u1', roles: 'admin' }, kcConfig, 'roles', 'kc');
    expect(user.roles).toEqual([]);
  });

  it('returns empty roles for unknown claim path', () => {
    const user = mapClaims({ sub: 'u1' }, kcConfig, 'no.such.path', 'kc');
    expect(user.roles).toEqual([]);
  });

  it('empty rolesClaim → no role extraction', () => {
    const user = mapClaims({ sub: 'u1', roles: ['admin'] }, kcConfig, '', 'kc');
    expect(user.roles).toEqual([]);
  });

  it('google: maps roles by email', () => {
    const config: AuthProviderConfig = {
      ...googleConfig,
      roles: { byEmail: { admin: ['alice@example.com'] } },
    };
    const user = mapClaims({ sub: 'u1', email: 'alice@example.com', email_verified: true }, config, '', 'g');
    expect(user.roles).toContain('admin');
  });

  it('byEmail ignores unverified or unflagged emails', () => {
    const config: AuthProviderConfig = {
      ...googleConfig,
      roles: { byEmail: { admin: ['alice@example.com'] } },
    };
    expect(mapClaims({ sub: 'u1', email: 'alice@example.com', email_verified: false }, config, '', 'g').roles).toEqual([]);
    expect(mapClaims({ sub: 'u1', email: 'alice@example.com' }, config, '', 'g').roles).toEqual([]);
  });

  it('keycloak: maps resource_access.<clientId>.roles', () => {
    const user = mapClaims(
      {
        sub: 'u1',
        realm_access: { roles: ['admin'] },
        resource_access: { 'my-client': { roles: ['editor'] } },
      },
      kcConfig,
      'realm_access.roles',
      'kc',
      'my-client',
    );
    expect(user.roles).toEqual(['admin', 'editor']);
  });

  it('keycloak: resource_access roles deduplicated', () => {
    const user = mapClaims(
      {
        sub: 'u1',
        realm_access: { roles: ['admin'] },
        resource_access: { 'my-client': { roles: ['admin', 'editor'] } },
      },
      kcConfig,
      'realm_access.roles',
      'kc',
      'my-client',
    );
    expect(user.roles).toEqual(['admin', 'editor']);
  });

  it('keycloak: missing resource_access → only realm roles', () => {
    const user = mapClaims(
      { sub: 'u1', realm_access: { roles: ['admin'] } },
      kcConfig,
      'realm_access.roles',
      'kc',
      'my-client',
    );
    expect(user.roles).toEqual(['admin']);
  });

  it('google: email not in byEmail → no roles', () => {
    const config: AuthProviderConfig = {
      ...googleConfig,
      roles: { byEmail: { admin: ['other@example.com'] } },
    };
    const user = mapClaims({ sub: 'u1', email: 'alice@example.com' }, config, '', 'g');
    expect(user.roles).toEqual([]);
  });
});

describe('byEmail for any provider', () => {
  it('microsoft: assigns role by email', () => {
    const config: AuthProviderConfig = {
      name: 'ms',
      provider: 'microsoft',
      roles: { byEmail: { admin: ['alice@example.com'] } },
    };
    expect(
      mapClaims({ sub: 'u1', email: 'alice@example.com', email_verified: true }, config, '', 'ms').roles,
    ).toEqual(['admin']);
  });
});

describe('isAllowedDomain', () => {
  const config: AuthProviderConfig = { name: 'g', provider: 'google', roles: { allowedDomains: ['ugent.be'] } };

  it('allows everything when allowedDomains is unset', () => {
    expect(isAllowedDomain({ email: 'x@gmail.com' }, googleConfig)).toBe(true);
  });

  it('accepts an email in a listed domain (case-insensitive)', () => {
    expect(isAllowedDomain({ email: 'Alice@UGent.be', email_verified: true }, config)).toBe(true);
  });

  it('rejects an email outside the listed domains', () => {
    expect(isAllowedDomain({ email: 'alice@gmail.com' }, config)).toBe(false);
  });

  it('rejects a missing email', () => {
    expect(isAllowedDomain({ sub: 'u1' }, config)).toBe(false);
  });

  it('rejects an explicitly unverified email', () => {
    expect(isAllowedDomain({ email: 'alice@ugent.be', email_verified: false }, config)).toBe(false);
  });

  it('does not match a suffix-lookalike domain', () => {
    expect(isAllowedDomain({ email: 'alice@evilugent.be' }, config)).toBe(false);
  });
});
