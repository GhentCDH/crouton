/**
 * Thin wrappers around the project's Prisma CLI plus git/backup safety for the
 * destructive `db pull` step.
 *
 * Shared by both `crouton-cli` (interactive terminal) and `crouton-api`
 * (dev-mode endpoint). Only uses `node:child_process` / `node:fs` — no
 * framework-specific dependencies.
 */

import { spawn } from 'node:child_process';
import { type Dirent, existsSync, readFileSync } from 'node:fs';
import { copyFile, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, relative, sep } from 'node:path';

/**
 * Load a .env file from `dir` (or the nearest parent that has one) into
 * `process.env` so that prisma commands inherit DATABASE_URL etc.
 * Uses Node ≥ 20.12 process.loadEnvFile — no dotenv dependency needed.
 * Does not override already-set env vars (process.loadEnvFile semantics).
 */
export const loadDotenv = (dir: string): void => {
  let d = dir;
  for (let i = 0; i < 6; i++) {
    const file = join(d, '.env');
    if (existsSync(file)) {
      process.loadEnvFile(file);
      return;
    }
    const parent = dirname(d);
    if (parent === d) break;
    d = parent;
  }
  if (!process.env['DATABASE_URL']) {
    console.warn('[crouton] No .env found and DATABASE_URL is not set — prisma commands may fail');
  }
};

/**
 * Resolve a CLI binary from the project's node_modules first, then fall back
 * to `npx <name>`. Prevents version mismatches where npx downloads a newer
 * major version that has different command names.
 */
export const resolveBin = (name: string, cwd: string): [string, string[]] => {
  let d = cwd;
  for (let i = 0; i < 6; i++) {
    const bin = join(d, 'node_modules', '.bin', name);
    if (existsSync(bin)) return [bin, []];
    const parent = dirname(d);
    if (parent === d) break;
    d = parent;
  }
  return ['npx', [name]];
};

/**
 * Quote an argument for cmd.exe. Windows needs `shell: true` to run `.cmd` shims
 * (Node refuses otherwise), and the shell joins args unescaped — so anything
 * beyond plain path characters is wrapped in quotes.
 * ponytail: does not neutralise `%VAR%` expansion; args are developer-supplied paths, not remote input.
 */
export const quoteWinArg = (a: string): string =>
  /^[\w./:\\=@-]+$/.test(a) ? a : `"${a.replace(/"/g, '""')}"`;

export const runProcess = (
  cmd: string,
  args: string[],
  cwd: string,
): Promise<{ code: number; stdout: string; stderr: string }> =>
  new Promise((resolve) => {
    const win = process.platform === 'win32';
    const child = spawn(cmd, win ? args.map(quoteWinArg) : args, { cwd, shell: win, env: process.env });
    let stdout = '';
    let stderr = '';
    child.stdout?.on('data', (d: Buffer | string) => (stdout += d.toString()));
    child.stderr?.on('data', (d: Buffer | string) => (stderr += d.toString()));
    child.on('error', (err) => resolve({ code: 1, stdout, stderr: stderr + String(err) }));
    child.on('close', (code) => resolve({ code: code ?? 0, stdout, stderr }));
  });

/** True when the given path has uncommitted changes (or git is unavailable → treated as clean). */
export const isGitDirty = async (cwd: string, path: string): Promise<boolean> => {
  const { code, stdout } = await runProcess('git', ['status', '--porcelain', '--', path], cwd);
  if (code !== 0) return false; // not a git repo / git missing — don't block
  return stdout.trim().length > 0;
};

/** Back up a schema file to `<schema>.bak` before a destructive pull. */
export const backupSchema = async (schemaPath: string): Promise<string> => {
  const dest = `${schemaPath}.bak`;
  await copyFile(schemaPath, dest);
  return dest;
};

export interface PrismaRunResult {
  ok: boolean;
  output: string;
}

/** `prisma validate` — true when the current schema file parses and validates. */
const prismaValidate = async (cwd: string, prismaConfig: string): Promise<PrismaRunResult> => {
  const [bin, prefix] = resolveBin('prisma', cwd);
  const { code, stdout, stderr } = await runProcess(bin, [...prefix, 'validate', '--config', prismaConfig], cwd);
  return { ok: code === 0, output: `${stdout}\n${stderr}`.trim() };
};

/**
 * Introspect the live database into the schema file. `force` ignores the
 * current schema (needed when it is invalid — Prisma refuses to pull otherwise).
 */
const prismaDbPull = async (cwd: string, prismaConfig: string, force = false): Promise<PrismaRunResult> => {
  const [bin, prefix] = resolveBin('prisma', cwd);
  const args = [...prefix, 'db', 'pull', '--config', prismaConfig, ...(force ? ['--force'] : [])];
  const { code, stdout, stderr } = await runProcess(bin, args, cwd);
  return { ok: code === 0, output: `${stdout}\n${stderr}`.trim() };
};

/** `prisma-case-format` — PascalCase models + camelCase fields with @@map/@map annotations. */
const prismaCaseFormat = async (cwd: string, schemaPath: string): Promise<PrismaRunResult> => {
  // Resolve bin from crouton's own node_modules to avoid ad-hoc npx download failures
  let binPath: string | undefined;
  try {
    const _require = createRequire(import.meta.url);
    binPath = _require.resolve('prisma-case-format/bin/cli.js');
  } catch { /* fall back to npx */ }

  const [cmd, args] = binPath
    ? [process.execPath, [binPath, '--file', schemaPath]]
    : ['npx', ['prisma-case-format', '--file', schemaPath]];
  const { code, stdout, stderr } = await runProcess(cmd, args, cwd);
  return { ok: code === 0, output: `${stdout}\n${stderr}`.trim() };
};

/** `prisma generate` for a datasource's config (triggers the `crouton-prisma` generator). */
export const prismaGenerate = async (cwd: string, prismaConfig: string): Promise<PrismaRunResult> => {
  const [bin, prefix] = resolveBin('prisma', cwd);
  const { code, stdout, stderr } = await runProcess(bin, [...prefix, 'generate', '--config', prismaConfig], cwd);
  return { ok: code === 0, output: `${stdout}\n${stderr}`.trim() };
};

/**
 * zod-prisma-types sometimes omits `import { z } from 'zod'` in generated
 * schema files. Scan the output directory and inject the import where missing.
 */
export const fixZodImports = async (zodOutputDir: string): Promise<number> => {
  let fixed = 0;
  const walk = async (dir: string): Promise<void> => {
    let entries;
    try {
      entries = await readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.name.endsWith('.ts')) {
        const src = await readFile(full, 'utf-8');
        if (src.includes('z.') && !src.includes('from \'zod\'') && !src.includes('from "zod"')) {
          await writeFile(full, `import { z } from 'zod';\n${src}`, 'utf-8');
          fixed++;
        }
      }
    }
  };
  await walk(zodOutputDir);
  return fixed;
};

/**
 * zod-prisma-types runs against a temp schema without the client generator, so
 * it imports `Prisma` from the bare `@prisma/client`, which cannot find a client
 * generated to a custom `output` (#597). Point those imports at the real client.
 * `clientModule` is the client entry without extension (e.g. `<output>/index`).
 */
export const fixPrismaClientImport = async (zodOutputDir: string, clientModule: string): Promise<number> => {
  let fixed = 0;
  const walk = async (dir: string): Promise<void> => {
    let entries;
    try {
      entries = await readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.name.endsWith('.ts')) {
        const src = await readFile(full, 'utf-8');
        if (!/from ['"]@prisma\/client['"]/.test(src)) continue;
        let rel = relative(dir, clientModule).split(sep).join('/');
        if (!rel.startsWith('.')) rel = `./${rel}`;
        await writeFile(full, src.replace(/from ['"]@prisma\/client['"]/g, `from '${rel}'`), 'utf-8');
        fixed++;
      }
    }
  };
  await walk(zodOutputDir);
  return fixed;
};

/**
 * After zod-prisma-types generates multi-file output, two ESM issues can occur:
 * 1. `src/index.ts` imports subdirs as bare directories (`from './modelSchema'`)
 *    which fails in Node ESM strip-only mode — needs explicit `./modelSchema/index`.
 * 2. Subdir barrel files (`modelSchema/index.ts`) may be absent entirely.
 *
 * This walks the output tree, patches directory imports in each `index.ts`, and
 * creates any missing barrel file by re-exporting all `.ts` siblings.
 */
export const fixEsmBarrels = async (outputDir: string): Promise<void> => {
  const walk = async (dir: string): Promise<void> => {
    let entries;
    try {
      entries = await readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    const subdirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);

    // Patch directory imports in index.ts
    const indexPath = join(dir, 'index.ts');
    if (existsSync(indexPath)) {
      let content = await readFile(indexPath, 'utf-8');
      let changed = false;
      for (const sub of subdirs) {
        const bare = `from './${sub}'`;
        const explicit = `from './${sub}/index'`;
        if (content.includes(bare)) {
          content = content.split(bare).join(explicit);
          changed = true;
        }
      }
      if (changed) await writeFile(indexPath, content, 'utf-8');
    }

    // Ensure each subdir has a barrel index.ts
    for (const sub of subdirs) {
      const subDir = join(dir, sub);
      const subIndex = join(subDir, 'index.ts');
      if (!existsSync(subIndex)) {
        let subEntries: Dirent[] = [];
        try {
          subEntries = await readdir(subDir, { withFileTypes: true });
        } catch { /* ignore */ }
        const barrel = subEntries
          .filter((e) => !e.isDirectory() && e.name.endsWith('.ts') && e.name !== 'index.ts')
          .map((e) => `export * from './${e.name.replace(/\.ts$/, '')}';`)
          .join('\n');
        await writeFile(subIndex, barrel ? `${barrel}\n` : '', 'utf-8');
      }
      await walk(subDir);
    }
  };
  await walk(outputDir);
};

const guardCroutonPrisma = (root: string, schemaPath: string): void => {
  let schema: string;
  try { schema = readFileSync(schemaPath, 'utf-8'); } catch { return; }
  if (!schema.includes('provider = "crouton-prisma"')) return;
  let d = root;
  for (let i = 0; i < 6; i++) {
    if (existsSync(join(d, 'node_modules', '.bin', 'crouton-prisma'))) return;
    const parent = dirname(d);
    if (parent === d) break;
    d = parent;
  }
  throw new Error('crouton-prisma generator not installed — run: <pm> add -D @ghentcdh/crouton-prisma');
};

export interface PullAndGenerateInput {
  root: string;
  prismaConfigPath: string;
  schemaPath: string;
}

export interface PullAndGenerateResult {
  ok: boolean;
  backupPath: string;
  /**
   * True when the existing schema was invalid: the previous `.bak` was kept
   * (not overwritten) and `db pull --force` re-introspected from scratch.
   */
  recoveredInvalidSchema: boolean;
  dbPull: PrismaRunResult;
  caseFormat?: PrismaRunResult;
  normalizeSchema?: { ok: boolean; renamed: number };
  /** Relation fields renamed because they collided with a scalar field (#539). */
  fieldCollisions?: FieldRename[];
  generate?: PrismaRunResult;
}

/**
 * Full pull-and-generate pipeline: validate → backup → dbPull → caseFormat →
 * normalizeSchema → resolveFieldCollisions → generate.
 *
 * If the current schema is invalid (e.g. a previous run failed half-way), the
 * last good `.bak` is kept and `db pull --force` is used — the schema is being
 * regenerated from the database anyway, so a broken one must not block it.
 *
 * Returns a structured result; callers handle UI / error presentation.
 * `dbPull` failure is fatal (returns early with `ok: false`); subsequent
 * step failures are recorded but non-fatal.
 *
 * zod post-processing (fixZodImports) is now owned by the crouton-prisma
 * generator and runs inside `prismaGenerate`.
 */
export const pullAndGenerate = async (
  input: PullAndGenerateInput,
): Promise<PullAndGenerateResult> => {
  const { root, prismaConfigPath, schemaPath } = input;
  loadDotenv(dirname(schemaPath));
  const recoveredInvalidSchema = !(await prismaValidate(root, prismaConfigPath)).ok;
  const hadBackup = existsSync(`${schemaPath}.bak`);
  const backupPath = recoveredInvalidSchema ? `${schemaPath}.bak` : await backupSchema(schemaPath);
  const dbPull = await prismaDbPull(root, prismaConfigPath, recoveredInvalidSchema);
  if (!dbPull.ok) {
    // A failed pull leaves the schema untouched, so a backup made just now is a stray
    // duplicate (e.g. `schema.prisma.bak` in a fresh scaffold without a database, #676).
    if (!recoveredInvalidSchema && !hadBackup) await rm(backupPath, { force: true });
    return { ok: false, backupPath, recoveredInvalidSchema, dbPull };
  }
  const caseFormat = await prismaCaseFormat(root, schemaPath);
  const normalized = await normalizeSchema(schemaPath);
  const fieldCollisions = await resolveSchemaFieldCollisions(schemaPath);
  guardCroutonPrisma(root, schemaPath);
  const generate = await prismaGenerate(root, prismaConfigPath);
  return {
    ok: true,
    backupPath,
    recoveredInvalidSchema,
    dbPull,
    caseFormat,
    normalizeSchema: { ok: true, renamed: normalized.renamed },
    fieldCollisions,
    generate,
  };
};

export interface FieldRename {
  model: string;
  from: string;
  to: string;
}

const FIELD_LINE_RE = /^(\s+)(\w+)(\s+)(\w+)(\[\]|\?)?/;

const modelNames = (schema: string) => new Set([...schema.matchAll(/^model\s+(\w+)\s*\{/gm)].map((m) => m[1]));

/** A field line is a relation when its type is a model in the schema or it carries `@relation(`. */
const isRelationLine = (line: string, models: Set<string>) =>
  models.has(FIELD_LINE_RE.exec(line)?.[4] ?? '') || line.includes('@relation(');

/**
 * Case-formatting can give a scalar column and a relation field the same name
 * (e.g. column `revision_status` + FK `revision_status_id → revision_status`
 * both become `revisionStatus`), which Prisma rejects with P1012. For every
 * model with duplicate field names, rename the relation field(s) to
 * `<name>Ref` (or `<name>Ref2`, … if taken). Scalars are never renamed — they
 * are referenced by `@relation(fields: [...])`, `@@index`, etc.
 */
export const resolveFieldCollisions = (schema: string): { schema: string; renames: FieldRename[] } => {
  const models = modelNames(schema);
  const renames: FieldRename[] = [];

  const out = schema.replace(/(^model\s+(\w+)\s*\{)(.*?)(^\})/gms, (_, head: string, model: string, body: string, tail: string) => {
    const lines = body.split('\n');
    const fields = lines.map((l) => FIELD_LINE_RE.exec(l));
    const taken = new Set(fields.flatMap((f) => (f ? [f[2]] : [])));
    const count = new Map<string, number>();
    for (const f of fields) if (f) count.set(f[2], (count.get(f[2]) ?? 0) + 1);

    fields.forEach((f, i) => {
      if (!f || (count.get(f[2]) ?? 0) < 2) return;
      if (!isRelationLine(lines[i], models)) return;
      let to = `${f[2]}Ref`;
      for (let n = 2; taken.has(to); n++) to = `${f[2]}Ref${n}`;
      taken.add(to);
      count.set(f[2], (count.get(f[2]) ?? 0) - 1);
      lines[i] = lines[i].replace(FIELD_LINE_RE, `$1${to}$3$4$5`);
      renames.push({ model, from: f[2], to });
    });
    return `${head}${lines.join('\n')}${tail}`;
  });

  return { schema: out, renames };
};

/** File wrapper around {@link resolveFieldCollisions}; only writes when something changed. */
const resolveSchemaFieldCollisions = async (schemaPath: string): Promise<FieldRename[]> => {
  const { schema, renames } = resolveFieldCollisions(await readFile(schemaPath, 'utf-8'));
  if (renames.length) await writeFile(schemaPath, schema, 'utf-8');
  return renames;
};

/** `"old": "new"` renames every field line named `old`; `relationOnly` limits it to relation fields (#540). */
type NormalizeRename = string | { to: string; relationOnly?: boolean };

interface NormalizeConfig {
  renames: Record<string, Record<string, NormalizeRename>>;
}

/**
 * Rename ugly auto-generated relation field names in a Prisma schema using a
 * `normalize-schema.json` config file placed next to the schema.
 */
export const normalizeSchema = async (
  schemaPath: string,
  configDir?: string,
): Promise<{ renamed: number }> => {
  const dir = configDir ?? dirname(schemaPath);
  const configPath = join(dir, 'normalize-schema.json');

  if (!existsSync(configPath)) return { renamed: 0 };

  const config = JSON.parse(
    await readFile(configPath, 'utf-8'),
  ) as NormalizeConfig;
  let schema = await readFile(schemaPath, 'utf-8');
  let renamed = 0;
  const models = modelNames(schema);

  for (const [modelName, fields] of Object.entries(config.renames)) {
    // Match the model block: `model ModelName { ... }`
    const modelRe = new RegExp(
      `(model\\s+${modelName}\\s*\\{)(.*?)(^})`,
      'ms',
    );
    schema = schema.replace(modelRe, (_, head: string, body: string, tail: string) => {
      for (const [ugly, rename] of Object.entries(fields)) {
        const { to, relationOnly } = typeof rename === 'string' ? { to: rename, relationOnly: false } : rename;
        // Replace field name at start of line (after optional whitespace)
        const fieldRe = new RegExp(`^(\\s+)${ugly}\\b(.*)$`, 'gm');
        const replaced = body.replace(fieldRe, (line: string, ws: string, rest: string) =>
          relationOnly && !isRelationLine(line, models) ? line : `${ws}${to}${rest}`,
        );
        if (replaced !== body) {
          body = replaced;
          renamed++;
        }
      }
      return `${head}${body}${tail}`;
    });
  }

  if (renamed > 0) {
    await writeFile(schemaPath, schema, 'utf-8');
  }

  return { renamed };
};