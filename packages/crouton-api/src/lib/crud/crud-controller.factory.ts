import {
  Body,
  Controller,
  SetMetadata,
  type Type,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { ZodObject, ZodRawShape } from 'zod';

import {
  type CrudOperation,
  type SecurityConfig,
  resolveDefinition,
  resourceControllerPath,
  schemaFor,
} from '@ghentcdh/crouton-core';
import { isZodSchema } from '@ghentcdh/crouton-core';

import { securityFor, securityForSub } from './crud.config';
import { DataSourceRegistry } from './data-access/adapter';
import {
  type CrudRepository,
  createCrudRepository,
} from './data-access/repository';
import type { OperationContext } from './operations/operation-context';
import { registerEndpoints } from './operations/register-endpoints';
import { type Resource } from './resource/ResourceConfig.schema';
import type { SubResourceConfig } from './resource/SubResource.schema';
import { ResourceConfigRegistry } from './resource-config.registry';
import { CROUTON_SECURITY, CroutonSecured, CroutonSecurityGuard } from './security';
import { WritableFieldsPipe, type WriteOp } from './writable-fields';
import {
  ZodValidationPipe,
  type ZodValidationPipeOptions,
} from './zod-validation.pipe';

/**
 * Dynamically build a NestJS controller class for the given resource config.
 *
 * The factory registers standard CRUD routes, schema/definition endpoints,
 * procedure-action routes, and sub-resource routes — skipping any operation
 * not enabled in `config`. The returned class can be passed directly to
 * a NestJS module's `controllers` array.
 *
 * @param config - Resource definition including model, route, operations, views, etc.
 * @param baseUrl - Absolute base URL prepended to operation URIs in schema payloads (e.g. `https://api.example.com`).
 * @param moduleDefaultSecurity
 * @param securityEnabled
 * @param prefix
 * @param schemaEnricher
 * @param moduleDefaultSecurity
 * @param securityEnabled
 * @param prefix
 * @param schemaEnricher
 * @param moduleDefaultSecurity
 * @param securityEnabled
 * @param prefix
 * @param schemaEnricher
 * @param moduleDefaultSecurity
 * @param securityEnabled
 * @param prefix
 * @param schemaEnricher
 */
export function createCrudController(
  config: Resource,
  baseUrl?: string,
  moduleDefaultSecurity?: SecurityConfig,
  securityEnabled = false,
  prefix?: string,
  schemaEnricher?: <T extends Record<string, unknown>>(
    schema: T,
  ) => Record<string, unknown>,
): Type {
  const { route, name, tag, idType = 'string' } = config;
  const definition = resolveDefinition(config);
  const listSchema = schemaFor(definition, 'findAll');
  const oneSchema = schemaFor(definition, 'findOne') ?? listSchema;
  const createSchema = schemaFor(definition, 'create');
  const updateSchema = schemaFor(definition, 'update');
  const explicitPatchSchema = schemaFor(definition, 'patch');
  const patchSchema =
    explicitPatchSchema ??
    (updateSchema && isZodSchema(updateSchema)
      ? (updateSchema as ZodObject<ZodRawShape>).partial()
      : undefined) ??
    updateSchema;
  const bodyDecorator = (
    schema: ReturnType<typeof schemaFor>,
    op: WriteOp,
    options?: ZodValidationPipeOptions,
  ): ParameterDecorator => {
    if (schema && isZodSchema(schema))
      return Body(new ZodValidationPipe(schema, options));
    // No Zod schema (custom resource / missing schema.ts): never pass the raw
    // body through — whitelist it to the declared writable columns.
    return Body(new WritableFieldsPipe(config.columns, op));
  };

  const resolveClient = (
    registry: DataSourceRegistry,
    resource: Resource,
  ): unknown => {
    try {
      return registry.resolve(resource.database);
    } catch (e) {
      // A resource with no datasource at all (kind=custom or custom adapter) is valid —
      // the repository receives undefined as its client.
      if (resource.kind === 'custom') return undefined;
      try {
        const adapter = registry.resolveAdapter(resource.database);
        if (adapter.kind !== 'prisma') return adapter.client;
      } catch {
        // fall through to re-throw original
      }
      throw e;
    }
  };

  class CrudControllerBase {
    protected readonly repo: CrudRepository;
    protected readonly configRegistry: ResourceConfigRegistry;
    constructor(
      registry: DataSourceRegistry,
      configRegistry: ResourceConfigRegistry,
    ) {
      // A custom resource may legitimately run in a project with no
      // datasources at all, so a resolve failure is not fatal for it — the
      // repository simply receives `ctx.prisma === undefined`.
      const prisma = resolveClient(registry, config);
      this.repo = createCrudRepository(
        prisma,
        config,
        registry,
        configRegistry,
      );
      this.configRegistry = configRegistry;
    }
  }

  const secure = (
    methodName: string,
    op: CrudOperation,
    sub?: SubResourceConfig,
  ): void => {
    const sec = sub
      ? securityForSub(config, sub, op, moduleDefaultSecurity)
      : securityFor(config, definition, op, moduleDefaultSecurity);
    if (sec) {
      const descriptor = Object.getOwnPropertyDescriptor(CrudControllerBase.prototype, methodName);
      if (descriptor) {
        SetMetadata(CROUTON_SECURITY, sec)(CrudControllerBase.prototype, methodName, descriptor);
      }
    }
  };

  const ctx: OperationContext = {
    cls: CrudControllerBase,
    config,
    definition,
    listSchema,
    oneSchema,
    createSchema,
    updateSchema,
    patchSchema,
    idParamMeta: {
      name: 'id',
      type: idType === 'number' ? 'number' : 'string',
    },
    bodyDecorator,
    baseUrl,
    moduleDefaultSecurity,
    secure,
    schemaEnricher,
  };

  registerEndpoints(ctx);

  // ── Class-level decorators ─────────────────────────────────────────────
  // A resource that declares a `parent` is reachable ONLY underneath it, so the
  // whole controller moves to `<parent.route>/:<param>/<route>`; every operation
  // route (``, `:id`, `schemas`, …) inherits the prefix, and the parent id is
  // available to handlers through the request they already receive.
  const controllerPath = resourceControllerPath(route, config.parent);
  Controller(prefix ? `${prefix}/${controllerPath}` : controllerPath)(
    CrudControllerBase,
  );
  // Only apply the dispatching guard when the module has security configured.
  // Without this, the guard's DI dependencies would fail to resolve in
  // projects that do not configure security at all.
  if (securityEnabled) {
    UseGuards(CroutonSecurityGuard)(CrudControllerBase);
  }
  // Routes without security metadata fail closed (authenticated required).
  CroutonSecured()(CrudControllerBase);
  ApiTags(tag)(CrudControllerBase);
  Object.defineProperty(CrudControllerBase, 'name', {
    value: `${name.charAt(0).toUpperCase() + name.slice(1)}Controller`,
  });
  Reflect.defineMetadata(
    'design:paramtypes',
    [DataSourceRegistry, ResourceConfigRegistry],
    CrudControllerBase,
  );

  return CrudControllerBase;
}
