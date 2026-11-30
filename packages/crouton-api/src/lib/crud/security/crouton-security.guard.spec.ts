import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { ModuleRef } from '@nestjs/core';
import { describe, expect, it } from 'vitest';

import { invalid } from '../../../testing/index';
import {
  CROUTON_SECURITY,
  CroutonSecured,
  CroutonSecurityGuard,
} from './crouton-security.guard';
import { SecurityGuardRegistry } from './security-guard.registry';

@Injectable()
class AuthenticatedGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest<{ user?: unknown }>();
    if (!req.user) throw new UnauthorizedException();
    return true;
  }
}

class DepGuard implements CanActivate {
  constructor(private readonly allow: boolean) {}
  canActivate(): boolean {
    return this.allow;
  }
}

const handler = (sec?: unknown): (() => void) => {
  const fn = (): void => undefined;
  if (sec) Reflect.defineMetadata(CROUTON_SECURITY, sec, fn);
  return fn;
};

@CroutonSecured()
class SecuredCtrl {}
class PlainCtrl {}

const ctx = (fn: () => void, cls: unknown, user?: unknown): ExecutionContext =>
  invalid<ExecutionContext>({
    getHandler: () => fn,
    getClass: () => cls,
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  });

const makeGuard = (guards: Record<string, new (...a: never[]) => CanActivate>) => {
  // Instances come from the container (DI), not `new cls()`.
  const instances = new Map<unknown, CanActivate>([
    [AuthenticatedGuard, new AuthenticatedGuard()],
    [DepGuard, new DepGuard(false)],
  ]);
  const moduleRef = invalid<ModuleRef>({ get: (cls: unknown) => instances.get(cls) });
  return new CroutonSecurityGuard(new SecurityGuardRegistry(guards as never), moduleRef);
};

describe('CroutonSecurityGuard', () => {
  const guard = makeGuard({ authenticated: AuthenticatedGuard, dep: DepGuard });

  it('fails closed: secured route without metadata requires authentication', async () => {
    await expect(guard.canActivate(ctx(handler(), SecuredCtrl))).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
    await expect(guard.canActivate(ctx(handler(), SecuredCtrl, { id: 'u' }))).resolves.toBe(true);
  });

  it('leaves non-crouton controllers (login, status) alone', async () => {
    await expect(guard.canActivate(ctx(handler(), PlainCtrl))).resolves.toBe(true);
  });

  it('honours explicit public opt-out', async () => {
    await expect(guard.canActivate(ctx(handler({ public: true }), SecuredCtrl))).resolves.toBe(true);
  });

  it('resolves named guards from the container (DI), not via new', async () => {
    await expect(guard.canActivate(ctx(handler({ guard: 'dep' }), SecuredCtrl))).resolves.toBe(false);
  });

  it('denies when no authenticated guard is registered', async () => {
    const g = makeGuard({ dep: DepGuard });
    await expect(g.canActivate(ctx(handler(), SecuredCtrl))).rejects.toBeInstanceOf(
      ForbiddenException,
    );
  });
});
