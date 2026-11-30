/**
 * serialize: deterministic text for the generated files.
 *
 * resource.json is emitted as 2-space JSON relying on object key insertion
 * order (the engine builds objects in a stable order and preserves existing
 * order when updating), so re-runs produce minimal git diffs and are idempotent.
 */

/**
 * Content for a resource's `schema.ts` — a default re-export of the model's
 * generated Zod schema. `exportName` / `importPath` come from project config.
 */
export const serializeSchemaTs = (
  exportName: string,
  importPath: string,
): string => {
  // Both values are interpolated into TypeScript source: refuse anything that
  // could break out of the identifier / string literal.
  if (!/^[A-Za-z_$][\w$]*$/.test(exportName))
    throw new Error(`Invalid schema export name "${exportName}".`);
  if (/['\\\r\n]/.test(importPath))
    throw new Error(`Invalid schema import path "${importPath}".`);
  return `import { ${exportName} } from '${importPath}';\n\nexport default ${exportName};\n`;
};
