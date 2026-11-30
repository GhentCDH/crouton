import { type CanActivate, Injectable, type Type } from '@nestjs/common';

@Injectable()
export class SecurityGuardRegistry {
  /** DI-built guard instances, keyed by class (set via {@link withInstances}). */
  private readonly instances = new Map<Type<CanActivate>, CanActivate>();

  constructor(
    private readonly guards: Record<string, Type<CanActivate>> = {},
  ) {}

  resolve(name: string): Type<CanActivate> {
    const g = this.guards[name];
    if (!g)
      throw new Error(
        `Unknown security guard "${name}". Register it in security.guards.`,
      );
    return g;
  }

  /** The container-managed instance for a named guard. */
  instance(name: string): CanActivate {
    const cls = this.resolve(name);
    const guard = this.instances.get(cls);
    if (!guard)
      throw new Error(`Security guard "${name}" was not instantiated by the module.`);
    return guard;
  }

  has(name: string): boolean {
    return name in this.guards;
  }

  classes(): Type<CanActivate>[] {
    return [...new Set(Object.values(this.guards))];
  }

  /**
   * Attach instances in {@link classes} order. Called from a `useFactory`
   * provider whose `inject` is `classes()`, so app guards keep their own
   * constructor dependencies.
   */
  withInstances(instances: CanActivate[]): this {
    this.classes().forEach((cls, i) => this.instances.set(cls, instances[i]));
    return this;
  }
}
