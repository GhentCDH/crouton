import type { CroutonUser, LoadedProvider } from '@crouton/auth';
import { getSessionSecret } from '@crouton/auth/server';
import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  Logger,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { BEARER_STRATEGY_SUFFIX, type TokenVerifier } from './strategies/bearer.strategy';
import type { OAuthCallbackUser } from './strategies/google.strategy';
import { SESSION_STRATEGY, createSessionStrategy } from './strategies/session.strategy';
import { createStrategiesForProvider } from './strategy-loader';

@Injectable()
export class CroutonAuthMiddlewareGuard implements CanActivate {
  private readonly bearerGuard: CanActivate;
  private readonly verifiers = new Map<string, TokenVerifier>();
  private readonly logger = new Logger('CroutonAuth');

  constructor(providers: LoadedProvider[]) {
    // Instantiate each strategy — the PassportStrategy base constructor
    // registers it with Passport's global registry under its name.
    let hasOAuth2 = false;
    for (const provider of providers) {
      const { bearer, oauth, verify } = createStrategiesForProvider(provider);
      new bearer();
      if (oauth) {
        new oauth();
        hasOAuth2 = true;
      }
      if (verify) this.verifiers.set(provider.strategyName, verify);
    }

    const strategyNames = providers.map((p) => `${p.strategyName}${BEARER_STRATEGY_SUFFIX}`);
    const secret = getSessionSecret();
    if (hasOAuth2 && !secret) {
      throw new Error(
        'CROUTON_AUTH_SECRET must be set: an auth provider has OAuth2 login configured (client secret + callback URL), ' +
          'and server-side logins are issued as crouton-signed session tokens.',
      );
    }
    if (secret) {
      new (createSessionStrategy(secret))();
      strategyNames.unshift(SESSION_STRATEGY);
    }
    this.bearerGuard = new (AuthGuard(strategyNames))();
  }

  /** Verifies the tokens returned by a provider's OAuth2 callback (access token first, then ID token). */
  async verifyLogin(providerId: string, tokens: OAuthCallbackUser | undefined): Promise<CroutonUser | null> {
    // providerId comes from the URL: only dispatch to a verifier we registered ourselves.
    const verify = this.verifiers.get(providerId);
    if (typeof verify !== 'function' || !tokens) return null;
    for (const token of [tokens.accessToken, tokens.idToken]) {
      const user = token ? await verify(token) : null;
      if (user) return user;
    }
    return null;
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      await (this.bearerGuard.canActivate(context) as Promise<boolean>);
    } catch (e) {
      const req = context.switchToHttp().getRequest<{ user?: CroutonUser; headers?: Record<string, unknown> }>();
      req.user = undefined;
      if (!(e instanceof UnauthorizedException)) {
        // The verifier itself failed (e.g. JWKS unreachable): fail loudly instead
        // of quietly treating every caller as anonymous.
        this.logger.error(`Token verification failed: ${e instanceof Error ? e.message : String(e)}`);
        throw new ServiceUnavailableException('Authentication is temporarily unavailable.');
      }
      // No token, or a token every strategy rejected (expired, wrong issuer, …):
      // continue anonymously — the route's security guard decides (401 when protected).
      if (/^Bearer\s/i.test(String(req.headers?.['authorization'] ?? ''))) {
        this.logger.warn('Rejected bearer token (invalid or expired); continuing unauthenticated.');
      }
    }
    return true;
  }
}
