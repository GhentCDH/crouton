import { Body, Param, Post, Req } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

import {
  isOperationEnabled,
  isOperationExternal,
} from '@ghentcdh/crouton-core';

import type { CrudRepository } from '../data-access/repository';
import type { SubResourceConfig } from '../resource/SubResource.schema';
import { childWriteBody } from './child-write-body';
import { def, desc } from './decorator.utils';
import type { OperationContext } from './operation-context';

const defaultCreate = (ctx: OperationContext) => {
  if (!isOperationEnabled(ctx.definition, 'create')) return null;
  if (isOperationExternal(ctx.definition, 'create')) return null;
  const { cls, config, createSchema, bodyDecorator } = ctx;
  const methodName = 'create';

  return {
    route: '',
    methodName,
    name: config.name,
    createFn: function (this: { repo: CrudRepository }, body: unknown, req: unknown) {
      return this.repo.create(body, req);
    },
    decorators: () => {
      bodyDecorator(createSchema, 'create', { coerceNullableUndefinedToNull: true })(
        cls.prototype,
        methodName,
        0,
      );
      Req()(cls.prototype, methodName, 1);
    },
  };
};

const childCreate = (sub: SubResourceConfig) => (ctx: OperationContext) => {
  if (!isOperationEnabled(sub.operations, 'create')) return null;
  const { cls } = ctx;
  const methodName = `createChild_${sub.childRoute}`;

  const createFn = async function (
    this: { repo: CrudRepository },
    id: string,
    body: unknown,
    req: unknown,
  ) {
    return this.repo.createChild(id, sub, childWriteBody(sub, body, 'create'), req);
  };

  const decorators = () => {
    Param('id')(cls.prototype, methodName, 0);
    Body()(cls.prototype, methodName, 1);
    Req()(cls.prototype, methodName, 2);
  };

  return {
    route: `:id/${sub.childRoute}`,
    methodName,
    name: sub.childRoute,
    createFn,
    decorators,
  };
};

/** Register `POST /`. Applies Zod body validation when the create schema is a Zod schema. No-ops when `create` is disabled. */
export const registerCreate = (
  ctx: OperationContext,
  sub?: SubResourceConfig,
): void => {
  const operationFn = sub ? childCreate(sub) : defaultCreate;
  const properties = operationFn(ctx);
  if (!properties) return;

  const { methodName, route, name } = properties;
  const { cls } = ctx;

  def(cls, methodName, properties.createFn);
  const d = desc(cls, methodName);
  Post(route)(cls.prototype, methodName, d);
  ApiOperation({ summary: `Create a ${name}` })(cls.prototype, methodName, d);
  ApiResponse({ status: 201, description: `${name} created` })(
    cls.prototype,
    methodName,
    d,
  );

  properties.decorators();
  ctx.secure(methodName, 'create', sub);
};
