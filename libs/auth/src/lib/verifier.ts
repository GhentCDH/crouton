import { createRemoteJWKSet, jwtVerify } from 'jose';

import { isAllowedDomain, mapClaims } from './claim-mapping';
import type { IssuerCheck } from './presets';
import type { AuthProviderConfig } from './schema';
import type { CroutonUser } from './types';

export type VerifierOptions = {
  issuer: IssuerCheck;
  clientId: string;
  audience?: string;
  /** Required `azp` (or `aud` member) — see `ProviderPreset.authorizedParty`. */
  authorizedParty?: string;
  rolesClaim: string;
  providerName: string;
  config: AuthProviderConfig;
  jwksUrl: string;
};

/** JWKS keys are asymmetric; never accept HS* / `none` (defense in depth). */
export const OIDC_ALGORITHMS = ['RS256', 'RS384', 'RS512', 'PS256', 'PS384', 'PS512', 'ES256', 'ES384', 'ES512', 'EdDSA'];

/** `azp === party`, or `aud` (string or array) contains it. */
export const isIssuedTo = (claims: Record<string, unknown>, party: string): boolean => {
  if (claims['azp'] === party) return true;
  const aud = claims['aud'];
  return aud === party || (Array.isArray(aud) && aud.includes(party));
};

const jwksSets = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

export const createOidcVerifier = (opts: VerifierOptions) => {
  let jwks = jwksSets.get(opts.jwksUrl);
  if (!jwks) {
    jwks = createRemoteJWKSet(new URL(opts.jwksUrl));
    jwksSets.set(opts.jwksUrl, jwks);
  }
  const issuerCheck = typeof opts.issuer === 'function' ? opts.issuer : undefined;

  return async (token: string): Promise<CroutonUser | null> => {
    try {
      const { payload } = await jwtVerify(token, jwks, {
        algorithms: OIDC_ALGORITHMS,
        ...(issuerCheck ? {} : { issuer: opts.issuer as string | string[] }),
        ...(opts.audience ? { audience: opts.audience } : {}),
      });
      const claims = payload as Record<string, unknown>;
      if (issuerCheck && !issuerCheck(claims)) return null;
      if (opts.authorizedParty && !isIssuedTo(claims, opts.authorizedParty)) return null;
      if (!isAllowedDomain(claims, opts.config)) return null;
      return mapClaims(claims, opts.config, opts.rolesClaim, opts.providerName, opts.clientId);
    } catch {
      return null;
    }
  };
};
