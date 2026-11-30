import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';

import type { SecurityConfig } from '@ghentcdh/crouton-core';

import { SecurityGuardRegistry } from './security-guard.registry';

export const CROUTON_SECURITY = 'crouton:security';

/**
 * Class-level marker for controllers whose routes crouton owns (resource CRUD
 * controllers, the dev resource builder). Handlers on a marked class with no
 * `crouton:security` metadata are **denied unless authenticated** — security
 * fails closed. Unmarked controllers (auth login, status, app layout) are left
 * alone so the login flow stays reachable.
 */
export const CROUTON_SECURED_CONTROLLER = 'crouton:secured-controller';
export const CroutonSecured = (): ClassDecorator =>
  SetMetadata(CROUTON_SECURED_CONTROLLER, true);

/** Guard name used when a secured route declares no security of its own. */
export const FAIL_CLOSED_GUARD = 'authenticated';

@Injectable()
export class CroutonSecurityGuard implements CanActivate {
  constructor(
    private readonly registry: SecurityGuardRegistry,
    private readonly moduleRef: ModuleRef,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const sec = Reflect.getMetadata(
      CROUTON_SECURITY,
      context.getHandler(),
    ) as SecurityConfig | undefined;

    if (sec && 'public' in sec) return true;

    if (!sec) {
      const secured = Reflect.getMetadata(
        CROUTON_SECURED_CONTROLLER,
        context.getClass(),
      ) as boolean | undefined;
      if (!secured) return true;
      // Fail closed: a crouton route without security requires authentication.
      if (!this.registry.has(FAIL_CLOSED_GUARD)) {
        throw new ForbiddenException(
          'Route has no security config and no "authenticated" guard is registered. ' +
            'Declare `security` on the resource or set `security.default`.',
        );
      }
      return this.run(FAIL_CLOSED_GUARD, context);
    }

    const names = Array.isArray(sec.guard) ? sec.guard : [sec.guard];
    for (const name of names) {
      if (!(await this.run(name, context))) return false;
    }
    return true;
  }

  private async run(name: string, context: ExecutionContext): Promise<boolean> {
    const cls = this.registry.resolve(name);
    // Resolve from the Nest container so app guards can inject dependencies.
    const guard = this.moduleRef.get(cls, { strict: false });
    return guard.canActivate(context) as boolean | Promise<boolean>;
  }
}
