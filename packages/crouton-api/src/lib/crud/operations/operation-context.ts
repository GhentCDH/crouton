import type {
  CrudOperation, SecurityConfig,
  resolveDefinition,
  schemaFor } from '@ghentcdh/crouton-core';

import { type Resource } from '../resource/ResourceConfig.schema';
import type { SubResourceConfig } from '../resource/SubResource.schema';
import type { WriteOp } from '../writable-fields';
import type { ZodValidationPipeOptions } from '../zod-validation.pipe';

export type OperationContext = {
  /** The dynamically-built controller class. */
  cls: { prototype: object };
  config: Resource;
  definition: ReturnType<typeof resolveDefinition>;
  listSchema: ReturnType<typeof schemaFor>;
  oneSchema: ReturnType<typeof schemaFor>;
  createSchema: ReturnType<typeof schemaFor>;
  updateSchema: ReturnType<typeof schemaFor>;
  patchSchema: ReturnType<typeof schemaFor>;
  /** `{ name: 'id', type: 'string' | 'number' }` for Swagger @ApiParam. */
  idParamMeta: { name: string; type: string };
  /** Body() decorator: ZodValidationPipe for Zod schemas, a writable-column whitelist otherwise. */
  bodyDecorator: (
    schema: ReturnType<typeof schemaFor>,
    op: WriteOp,
    options?: ZodValidationPipeOptions,
  ) => ParameterDecorator;
  baseUrl?: string;
  /** Module-level default security (fallback when neither op nor resource declares security). */
  moduleDefaultSecurity?: SecurityConfig;
  /** Tag a just-defined handler with its effective security metadata. */
  secure: (
    methodName: string,
    op: CrudOperation,
    sub?: SubResourceConfig,
  ) => void;
  /**
   * Called on every schema-serving request with the built payload; its return
   * value is spread into the payload. Use for dynamic fields like
   * `generatedTimestamp` or computed values derived from the schema itself.
   */
  schemaEnricher?: <T extends Record<string, unknown>>(
    schema: T,
  ) => Record<string, unknown>;
};
