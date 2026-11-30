/**
 * `crouton create datasource` — scaffold a new self-describing datasource:
 * `data-sources/<name>/{data-source.json,index.ts}` plus a per-datasource
 * `prisma/<name>/{schema.prisma,prisma.config.ts}`. Interactive by default;
 * fully scriptable via flags. The file set comes from the pure
 * `buildDatasourceFiles` engine helper.
 */

import * as clack from '@clack/prompts';
import pc from 'picocolors';

import {
  type LoadedConfig,
  buildDatasourceFiles,
  loadConfig,
  loadDatasources,
} from '@ghentcdh/crouton-codegen';

import { CancelledError, assertNotCancel } from '../prompts';
import { writeScaffoldFiles } from '../scaffold/scaffold-files';
import { resolve as pathResolve } from 'node:path';

const DATASOURCE_NAME_RE = /^[a-z][a-z0-9_-]*$/i;
const ENV_VAR_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

export interface CreateDatasourceOptions {
  cwd?: string;
  name?: string;
  adapter?: 'prisma' | 'custom';
  type?: string;
  urlEnv?: string;
  generatedImport?: string;
  zodOutput?: string;
  prismaSchema?: string;
  prismaConfig?: string;
  clientOutput?: string;
  default?: boolean;
  dryRun?: boolean;
  yes?: boolean;
}

/** Datasource types offered in the prompt (each maps to a Prisma provider in the scaffold). */
const DATASOURCE_TYPES = ['postgres', 'mysql', 'sqlite', 'sqlserver', 'mongodb', 'cockroachdb'];

/** Convert a datasource name to a default env var, e.g. `analyticsdb` → `ANALYTICSDB_DATABASE_URL`. */
const defaultUrlEnv = (name: string): string =>
  `${name.replace(/[^a-zA-Z0-9]+/g, '_').toUpperCase()}_DATABASE_URL`;

export const runCreateDatasource = async (opts: CreateDatasourceOptions): Promise<void> => {
  const cwd = pathResolve(opts.cwd ?? process.cwd());
  clack.intro(pc.bold('crouton create datasource'));

  try {
    let loaded: LoadedConfig;
    try {
      loaded = await loadConfig(cwd);
    } catch {
      clack.log.error(
        'No crouton.json found. Create one first (e.g. run `crouton update resources`), then add datasources.',
      );
      throw new CancelledError();
    }

    const existing = await loadDatasources(loaded).catch(() => []);
    const existingNames = new Set(existing.map((d) => d.name));
    const hasDefault = existing.some((d) => d.default);

    // ── name ──────────────────────────────────────────────────────────────
    const name =
      opts.name ??
      (opts.yes
        ? undefined
        : (assertNotCancel(
            await clack.text({
              message: 'Datasource name',
              placeholder: 'analyticsdb',
              validate: (v) => {
                if (!v?.trim()) return 'Name is required';
                if (!DATASOURCE_NAME_RE.test(v.trim())) return 'Use letters, digits, - or _';
                if (existingNames.has(v.trim())) return `Datasource "${v.trim()}" already exists`;
                return undefined;
              },
            }),
          ) as string));
    if (!name) {
      clack.log.error('A datasource name is required (pass --name).');
      throw new CancelledError();
    }
    // --name skips the prompt's validation; it ends up in paths and generated TS.
    if (!DATASOURCE_NAME_RE.test(name)) {
      clack.log.error(`Invalid datasource name "${name}". Use letters, digits, - or _, starting with a letter.`);
      throw new CancelledError();
    }
    if (existingNames.has(name)) {
      clack.log.error(`Datasource "${name}" already exists.`);
      throw new CancelledError();
    }

    // ── adapter ───────────────────────────────────────────────────────────────
    const adapter: 'prisma' | 'custom' =
      opts.adapter ??
      (opts.yes
        ? 'prisma'
        : (assertNotCancel(
            await clack.select({
              message: 'Which adapter?',
              options: [
                { value: 'prisma', label: 'prisma', hint: 'Prisma ORM (generates schema, types, client)' },
                { value: 'custom', label: 'custom', hint: 'Supply your own DataSourceAdapter' },
              ],
              initialValue: 'prisma',
            }),
          ) as 'prisma' | 'custom'));
    if (adapter !== 'prisma' && adapter !== 'custom') {
      throw new Error(`--adapter must be "prisma" or "custom", got "${adapter}".`);
    }

    // ── type (Prisma only: picks the schema provider) ───────────────────────
    const type =
      opts.type ??
      (adapter !== 'prisma' || opts.yes
        ? undefined
        : assertNotCancel<string>(
            await clack.select<string>({
              message: 'Database type',
              options: DATASOURCE_TYPES.map((t) => ({ value: t, label: t })),
              initialValue: 'postgres',
            }),
          ));

    // ── url env ─────────────────────────────────────────────────────────────
    // Required for Prisma (the connection string must come from somewhere).
    // Optional for custom adapters — their connection config can be anything.
    let urlEnv: string | undefined = opts.urlEnv;
    if (urlEnv === undefined) {
      if (adapter === 'prisma') {
        urlEnv = opts.yes
          ? defaultUrlEnv(name)
          : (assertNotCancel(
              await clack.text({
                message: 'Env var for the connection URL',
                initialValue: defaultUrlEnv(name),
                validate: (v) => (v?.trim() ? undefined : 'Required'),
              }),
            ) as string);
      } else if (!opts.yes) {
        const raw = assertNotCancel(
          await clack.text({
            message: 'Env var for the connection URL (optional — leave blank to skip)',
            placeholder: defaultUrlEnv(name),
          }),
        ) as string;
        urlEnv = raw.trim() || undefined;
      }
    }

    // --url-env is interpolated into generated code (process.env.X).
    if (urlEnv !== undefined && !ENV_VAR_RE.test(urlEnv)) {
      clack.log.error(`Invalid env var name "${urlEnv}". Use letters, digits and _, not starting with a digit.`);
      throw new CancelledError();
    }

    // ── generated types import (Prisma only) ────────────────────────────────
    let generatedImport: string | undefined;
    if (adapter === 'prisma') {
      generatedImport =
        opts.generatedImport ??
        (opts.yes
          ? `@app/generated/${name}`
          : (assertNotCancel(
              await clack.text({
                message: 'Import path for this datasource’s generated Zod types',
                initialValue: `@app/generated/${name}`,
                validate: (v) => (v?.trim() ? undefined : 'Required'),
              }),
            ) as string));
    }

    // ── default? ──────────────────────────────────────────────────────────
    let makeDefault = opts.default ?? false;
    if (opts.default === undefined && !opts.yes) {
      if (existing.length === 0) {
        makeDefault = true; // first datasource is the default
      } else if (!hasDefault) {
        makeDefault = assertNotCancel(
          await clack.confirm({ message: 'Mark this datasource as the default?', initialValue: false }),
        ) as boolean;
      }
    }
    if (makeDefault && hasDefault) {
      clack.log.warn('Another datasource is already marked default; leaving this one non-default.');
      makeDefault = false;
    }

    const { files, resolved, notes } = buildDatasourceFiles({
      name,
      adapter,
      dataSourcesDir: loaded.config.dataSourcesDir,
      urlEnv,
      generatedTypesImport: generatedImport,
      type,
      default: makeDefault,
      prismaSchema: opts.prismaSchema,
      prismaConfig: opts.prismaConfig,
      zodOutput: opts.zodOutput,
      clientOutput: opts.clientOutput,
    });

    await writeScaffoldFiles({
      root: loaded.root,
      title: `Datasource ${pc.cyan(resolved.name)}${resolved.default ? pc.dim(' (default)') : ''}`,
      files,
      notes,
      dryRun: opts.dryRun,
      yes: opts.yes,
      doneLabel: 'Datasource',
    });
  } catch (err) {
    if (err instanceof CancelledError) {
      clack.cancel('Cancelled.');
      // Nothing was done: never let CI read a cancel as success.
      process.exitCode = 1;
      return;
    }
    throw err;
  }
};
