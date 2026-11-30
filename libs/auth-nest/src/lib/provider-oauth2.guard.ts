import { BadRequestException, type CanActivate, type ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard, type IAuthGuard } from '@nestjs/passport';

import { loginState } from './login-state';

type OAuthRequest = { params: { provider?: string }; path?: string; query?: Record<string, unknown> };

/**
 * Dynamic guard that reads the `:provider` route param and runs passport.authenticate()
 * against the matching OAuth2 strategy. Handles both login initiation (302 redirect)
 * and the callback (populates req.user).
 *
 * Login requires a frontend-generated `?state=`; it is sent to the provider as the
 * OAuth2 `state` and echoed back on the callback (see `login-state.ts`).
 */
@Injectable()
export class ProviderOAuth2Guard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<OAuthRequest>();
    const providerName = req.params['provider'];
    if (!providerName) return false;

    if (!req.path?.endsWith('/callback')) {
      const state = loginState(req.query?.['state']);
      if (!state) throw new BadRequestException('Missing or invalid login state.');
      return (new (withState(providerName, state))()).canActivate(context) as Promise<boolean>;
    }
    try {
      return await (new (AuthGuard(providerName))().canActivate(context) as Promise<boolean>);
    } catch {
      // Denied consent / failed code exchange: let the controller redirect with #error.
      return true;
    }
  }
}

/** AuthGuard for `providerName` that passes `state` to passport.authenticate(). */
const withState = (providerName: string, state: string): new () => IAuthGuard =>
  class extends AuthGuard(providerName) {
    override getAuthenticateOptions() {
      return { state };
    }
  };
