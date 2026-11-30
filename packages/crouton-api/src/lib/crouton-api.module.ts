import { type LoadedProvider, loadAuthProviders } from '@crouton/auth/server';
import { AuthController, CroutonAuthMiddlewareGuard, buildGuardClasses } from '@crouton/auth-nest';
import { type CanActivate, type DynamicModule, Logger, Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';

import { errorMessage, registerResourceExtensions } from '@ghentcdh/crouton-core';

import type { CroutonAppConfig } from './crud/app-config';
import { createAppLayoutController } from './crud/app-layout';
import { type LoadedConfig, loadConfig } from './crud/config/read';
import { CroutonValidationExceptionFilter } from './crud/crouton-validation.filter';
import { createCrudController } from './crud/crud-controller.factory';
import { validateCustomRepository } from './crud/custom-repository';
import type {
  DataSourceAdapter,
  DataSourceEntry,
} from './crud/data-access/adapter';
import {
  DataSourceRegistry,
  loadDataSourcesFromDir,
} from './crud/data-access/adapter';
import { DevResourcesController } from './crud/dev/dev-resources.controller';
import { IS_DEV } from './crud/dev-mode';
import { loadEnumRegistry } from './crud/enum-registry';
import { HttpExceptionDuckFilter } from './crud/http-exception.filter';
import { LanguageInterceptor, TranslationRegistry } from './crud/i18n';
import { NoCacheInterceptor } from './crud/interceptors/no-cache.interceptor';
import { loadResourceConfigsFromDir } from './crud/loader';
import { FileSystemResourceConfigLoader } from './crud/loader/fs-resource-config.loader';
import { type ResourceConfigLoader } from './crud/loader/resource-config.loader';
import { type Resource } from './crud/resource/ResourceConfig.schema';
import { resourceLoadErrorsRegistry } from './crud/resource/resource-load-errors.registry';
import { ResourceConfigRegistry } from './crud/resource-config.registry';
import { CroutonSecurityGuard, SecurityGuardRegistry } from './crud/security';
import { createStatusController } from './crud/status';
import { warnMissingUniqueConstraints } from './crud/unique-validation';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Auth providers from `crouton.json` `authProvidersDir` (default `src/app/auth-providers`). */
const loadConfiguredAuthProviders = (config: LoadedConfig) =>
  loadAuthProviders(join(config.configDir, config.authProvidersDir || 'src/app/auth-providers'));

@Module({
  controllers: [],
  providers: [],
  exports: [],
})
export class CroutonApiModule {
  async onModuleInit() {
    // BigInt has no toJSON — JSON.stringify throws "Do not know how to serialize a BigInt".
    // Patch once so every response containing BigInt fields (e.g. Prisma Int8 / BigInt columns) works.
    type WithToJSON = { toJSON?: () => unknown };
    if (!(BigInt.prototype as WithToJSON).toJSON) {
      (BigInt.prototype as WithToJSON).toJSON = function () {
        return Number(this);
      };
    }
    // Decimal: Prisma.Decimal.prototype.toJSON returns a string by default ("80" instead of 80).
    // Patch to emit numbers — consistent with BigInt fix and jsonSchemaOpts (Decimal → type:"number").
    // Import from runtime/client (stable, no generated client needed) with a fallback for older Prisma.
    try {
      const { Decimal } = await import('@prisma/client/runtime/client');
      (Decimal.prototype as WithToJSON).toJSON = function () {
        return parseFloat(this.toString());
      };
    } catch {
      // @prisma/client runtime not reachable — Decimal fields will serialize as strings
    }
  }

  private static forResources(
    configs: Resource[],
    dataSources: DataSourceEntry[],
    loader: ResourceConfigLoader,
    appConfig: CroutonAppConfig,
    config: LoadedConfig,
    authProviders: LoadedProvider[] = [],
  ): DynamicModule {
    const { baseUrl, prefix, security } = appConfig;
    const dataSourceRegistry = new DataSourceRegistry(dataSources);

    // Build auth-derived guard classes and merge with app-configured guards.
    const authGuardClasses = authProviders.length > 0 ? buildGuardClasses(authProviders) : {};
    const mergedGuards = { ...authGuardClasses, ...(security?.guards ?? {}) };

    // Security guard registry: maps guard names to their NestJS guard classes.
    const guardRegistry = new SecurityGuardRegistry(mergedGuards);
    const hasAuth = authProviders.length > 0;
    const securityEnabled = !!security || hasAuth;

    // defaultSecurity: explicit app config wins; then default provider's defaultSecurity.
    const defaultProviderSecurity = authProviders.find((p) => p.isDefault)?.config.defaultSecurity;
    const moduleDefaultSecurity = security?.default ?? defaultProviderSecurity;
    if (securityEnabled && moduleDefaultSecurity && 'public' in moduleDefaultSecurity) {
      new Logger('CroutonApiModule').warn(
        'Default security is { public: true }: resources without their own `security` are reachable without authentication.',
      );
    }
    if (IS_DEV && !securityEnabled) {
      new Logger('CroutonApiModule').warn(
        'CROUTON_SCHEMA_EDITOR is on without any auth provider or security config: the resource editor ' +
          'endpoints (which write resource.json and can restart the server) are open to anyone who can reach this host.',
      );
    }

    // Load enum registry
    const startDir =
      typeof __dirname !== 'undefined'
        ? __dirname
        : dirname(fileURLToPath(import.meta.url));
    const enumRegistry = loadEnumRegistry(startDir, config.enumsFile);

    // Validate that each resource can actually serve what it advertises:
    // a prisma resource needs its model on the client, a custom resource needs
    // a repository.ts implementing every enabled operation. Failures are
    // skipped and recorded so they appear on the status page instead of
    // crashing the server.
    const validConfigs: Resource[] = [];
    for (const c of configs) {
      // Resolve the datasource adapter to determine data-access strategy.
      // Dispatch branches on the adapter kind, not on config.kind.
      // config.kind controls schema source only (prisma = schema.ts, custom = columns).
      let adapter: DataSourceAdapter | undefined;
      if (c.database || dataSourceRegistry.entries().length > 0) {
        try {
          adapter = dataSourceRegistry.resolveAdapter(c.database);
        } catch (e: unknown) {
          // A named datasource that doesn't exist is always an error.
          // No datasource at all is ok for kind=custom or custom-adapter resources.
          if (c.database) {
            resourceLoadErrorsRegistry.record({
              name: c.name,
              path: c.route,
              error: errorMessage(e),
            });
            continue;
          }
        }
      }

      const adapterIsCustom = adapter ? adapter.kind !== 'prisma' : false;
      const hasRepository = !!c.repository;
      // Adapter exposes the CRUD surface → factory routes through it; no repository.ts needed.
      const adapterHasCrud = !!(adapter?.findAll && adapter.count);

      if (adapterHasCrud && !hasRepository) {
        // Adapter guarantees CRUD; skip validateCustomRepository.
        validConfigs.push(c);
        continue;
      }

      // A per-resource repository.ts or a custom-adapter datasource without CRUD surface →
      // validate that the enabled operations can be served.
      if (hasRepository || adapterIsCustom || c.kind === 'custom') {
        let adapterClient: unknown = adapter?.client;
        // kind=custom on a prisma adapter: the adapter client is a PrismaClient, not
        // a repository — don't pass it as a fallback repository to the validator.
        if (!adapterIsCustom && !hasRepository) {
          adapterClient = undefined;
        }
        const problem = validateCustomRepository(
          c,
          c.repository,
          adapterClient,
        );
        if (problem) {
          resourceLoadErrorsRegistry.record({
            name: c.name,
            path: c.route,
            error: problem,
          });
          continue;
        }
        validConfigs.push(c);
        continue;
      }

      // Prisma adapter, no per-resource repository.ts: validate model.
      if (!c.model) {
        resourceLoadErrorsRegistry.record({
          name: c.name,
          path: c.route,
          error:
            `"model" is required for resource "${c.name}" on a Prisma datasource. ` +
            'Set "model" to the Prisma model name, or set adapter: "custom" on the datasource.',
        });
        continue;
      }
      if (adapter && adapter.supports && !adapter.supports(c.model)) {
        resourceLoadErrorsRegistry.record({
          name: c.name,
          path: c.route,
          error: `Model "${c.model}" not found on the provided PrismaClient. Check the resource config for "${c.name}".`,
        });
        continue;
      }
      validConfigs.push(c);
    }

    warnMissingUniqueConstraints(validConfigs, dataSourceRegistry);

    const configRegistry = new ResourceConfigRegistry(loader, validConfigs);

    // Translation registry: wire up when i18n is configured.
    let translationRegistry: TranslationRegistry | undefined;
    if (config.i18n) {
      const translationsDir = join(
        config.configDir,
        config.i18n.translationsDir,
      );
      translationRegistry = new TranslationRegistry(
        translationsDir,
        config.i18n,
      );
    }

    const controllers = [
      ...validConfigs.map((c) =>
        createCrudController(
          c,
          baseUrl,
          moduleDefaultSecurity,
          securityEnabled,
          prefix,
          appConfig.schemaEnricher,
        ),
      ),
      createAppLayoutController(
        configs,
        config.sidebarGroups,
        config.title,
        config.autoSave ?? true,
        translationRegistry,
        config.i18n,
        prefix,
        config.logo,
        config.rules.tableDownload,
      ),
      // Only registered (and thus only visible in Swagger/routing) when the
      // visual resource builder is enabled — see dev-resources.controller.ts.
      ...(IS_DEV ? [DevResourcesController] : []),
      createStatusController(enumRegistry, translationRegistry, prefix),
      ...(hasAuth ? [AuthController] : []),
    ];

    return {
      module: CroutonApiModule,
      controllers,
      exports: [ResourceConfigRegistry],
      providers: [
        { provide: APP_INTERCEPTOR, useClass: NoCacheInterceptor },
        { provide: APP_FILTER, useClass: HttpExceptionDuckFilter },
        { provide: APP_FILTER, useClass: CroutonValidationExceptionFilter },
        { provide: DataSourceRegistry, useValue: dataSourceRegistry },
        { provide: ResourceConfigRegistry, useValue: configRegistry },
        // Auth providers token used by AuthController.
        ...(hasAuth
          ? [
              { provide: 'CROUTON_AUTH_PROVIDERS', useValue: authProviders },
              { provide: 'CROUTON_APP_INFO', useValue: { title: config.title, logo: config.logo } },
              {
                provide: CroutonAuthMiddlewareGuard,
                useValue: new CroutonAuthMiddlewareGuard(authProviders),
              },
              { provide: APP_GUARD, useExisting: CroutonAuthMiddlewareGuard },
            ]
          : []),
        // Security providers only registered when security is configured;
        // without guards the dispatching guard is never applied (see factory).
        ...(securityEnabled
          ? [
              {
                provide: SecurityGuardRegistry,
                useFactory: (...instances: CanActivate[]) =>
                  guardRegistry.withInstances(instances),
                inject: guardRegistry.classes(),
              },
              { provide: APP_GUARD, useClass: CroutonSecurityGuard },
              ...guardRegistry.classes(),
            ]
          : []),
        ...(translationRegistry
          ? [
              {
                provide: TranslationRegistry,
                useValue: translationRegistry,
              },
              {
                provide: APP_INTERCEPTOR,
                useValue: new LanguageInterceptor(translationRegistry),
              },
            ]
          : []),
      ],
    };
  }

  static async forResourceDir(
    dirPath: string,
    dataSourcesPath: string,
    appConfig: CroutonAppConfig,
  ): Promise<DynamicModule> {
    // Register extensions before parsing resource.json files — ordering contract.
    if (appConfig.extensions) registerResourceExtensions(appConfig.extensions);
    const config = await loadConfig();
    const loader = new FileSystemResourceConfigLoader(
      dirPath,
      appConfig.baseUrl,
      config.enumsFile,
    );
    const configs = await loadResourceConfigsFromDir(
      dirPath,
      appConfig.baseUrl,
      config.enumsFile,
    );
    const dataSources = await loadDataSourcesFromDir(dataSourcesPath);
    const authProviders = await loadConfiguredAuthProviders(config);

    return CroutonApiModule.forResources(
      configs,
      dataSources,
      loader,
      appConfig,
      config,
      authProviders,
    );
  }

  static async forLoader(
    loader: ResourceConfigLoader,
    configs: Resource[],
    dataSources: DataSourceEntry[],
    appConfig: CroutonAppConfig,
  ): Promise<DynamicModule> {
    const config = await loadConfig();
    const authProviders = await loadConfiguredAuthProviders(config);
    return CroutonApiModule.forResources(
      configs,
      dataSources,
      loader,
      appConfig,
      config,
      authProviders,
    );
  }
}
