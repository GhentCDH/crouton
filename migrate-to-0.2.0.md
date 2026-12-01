# Migration Guide — 0.1.0 → 0.2.0

Hand this file to an AI assistant from the root of an existing crouton app:

```
Read migrate-to-0.2.0.md and apply every applicable step to this repository.
Run each "Detect" command first; skip a step when it finds nothing.
At the end, print a short report: step → applied / skipped / needs manual review.
```

No `resource.json` changes are required — every `resource.json` valid on 0.1.0 is valid on 0.2.0.
Coming from a `0.0.1-alpha.x` release? Do [Step 0](#step-0--coming-from-an-alpha) first.
The breaking changes are in **runtime behaviour of hooks**, **filter handling**, the **generated Prisma
client workspace layout**, the **default free-text search**, **CLI exit codes**, and a few **frontend renderer
details**.

**Already on `0.2.0-rc.0`?** Do Step 1 (new version), then only what changed after rc.0: Step 4 (the `schema.ts`
part), the rc.0 note near the end of Step 6, Steps 10–13, skim Step 14, Step 15 (security defaults), and Step 16.

Placeholders below: `<name>` = the npm scope used for generated packages (see
`@<name>/generated-default-types` in an app `package.json`), `<prefix>` = the folder that holds `apps/` and
`generated/` (empty for single-project workspaces), `<ds>` = datasource name (`default` unless you added more).

---

## Step 0 — Coming from an alpha

Apps still on `0.0.1-alpha.x` (the `alpha` dist-tag) upgrade without install errors, but their resource files use
pre-0.1.0 shapes and fail validation: no CRUD routes get mapped, and the cause only shows in
`/crouton/status.json` (e.g. `'model' moved to source.model (run crouton migrate)`).

**Detect**: `grep -rln '"model"\|"display"' --include=resource.json . | grep -v node_modules`

**Fix**: after Step 1, run `pnpm crouton migrate --yes` (per project: `--project <prefix>`), then
`pnpm crouton validate`. Fix by hand whatever either reports.

---

## Step 1 — Update packages

All crouton packages are released in lockstep.

```bash
pnpm up "@ghentcdh/crouton-*@0.2.0-rc.1" "@ghentcdh/create-crouton@0.2.0-rc.1"
```

Packages no longer publish under the `alpha` dist-tag. Replace any `@alpha` / `alpha` range in `package.json`
with an explicit version.

- **CLI not installed?** `pnpm up` only updates packages you already have. Apps that depend only on
  `@ghentcdh/create-crouton` need the CLI for the later steps: `pnpm add -D -w @ghentcdh/crouton-cli@0.2.0-rc.1`.
- **`"*"` ranges in workspace libs** (e.g. `"@ghentcdh/crouton-api": "*"` in a shared lib's
  `peerDependencies`) keep resolving to the old version, which gives two crouton copies and TS2742 errors
  (*inferred type cannot be named without a reference to …/node_modules/@ghentcdh/crouton-api*). Pin them too.

**Detect**: `grep -rn '"@ghentcdh/crouton-[a-z-]*": "\*"' --include=package.json . | grep -v node_modules`

---

## Step 2 — `beforeWrite` now runs on delete (breaking)

`beforeWrite(data, ctx)` is now called before **every delete** (resource, sub-resource, custom repository),
with `data === undefined` and `ctx.op === 'delete'`. It can throw to block the delete. Its return value is
ignored on delete.

A hook that reads `data` unguarded now crashes every delete with a 500.

**Detect**

```bash
grep -rln "beforeWrite" --include=hooks.ts --include='*.hooks.ts' . | grep -v node_modules
```

**Fix** — in every `beforeWrite`, return early for delete unless you want to guard it:

```ts
// before
beforeWrite: async (data, ctx) => ({ ...data, updatedBy: ctx.request.user.email }),

// after
beforeWrite: async (data, ctx) => {
  if (ctx.op === 'delete') return data;            // or: throw new ForbiddenException() to block
  return { ...data, updatedBy: ctx.request.user.email };
},
```

Code that switches on `ctx.op` and has a `default:` branch must handle `'delete'` explicitly.
If a hook previously relied on "delete is never checked", add the access check here — this is now the
place to block deletes.

---

## Step 3 — Sub-resource list hooks now run (behaviour change)

`GET /<parent>/:id/<child>` now runs the child's `beforeFindAll` and `afterFindAll` hooks (from
`hooks/<child>.ts` or the child dir's `hooks.ts`), the same as a top-level list. Before 0.2.0 they were
skipped.

**Detect**

```bash
grep -rln "beforeFindAll\|afterFindAll" --include='*.ts' . | grep -v node_modules | grep hooks
```

**Fix** — for each sub-resource hook file found, check that `beforeFindAll` / `afterFindAll`:

- do not assume `ctx.parent` is undefined (it is now set for sub-resource lists), and
- do not add a filter that duplicates the parent FK the framework already applies.

No change is needed if the hooks are only meant for top-level lists **and** are correct for nested lists too.

If you worked around the skipped hooks by copying `beforeFindAll` logic into a custom repository's
`findAllByParent`, remove that copy — the hook now runs before `findAllByParent`, so the logic would run twice.

---

## Step 4 — Broken `hooks.ts` / `schema.ts` takes the resource offline (behaviour change)

If a `hooks.ts` (resource or sub-resource) throws on import, the resource is **no longer served** (it was
served without hooks before — failing open). A failing sub-resource hooks file also takes the parent down.
The failure is listed on the status page / resource load errors.

The same now holds for `schema.ts`: one that fails to import, or whose default export is not a zod schema, used to
serve the resource without a schema; now it is not served. Missing generated types get a hint to regenerate.

**Detect** — start the backend and check the log / `/crouton/status.json` for
`Failed to import hooks — resource not served`, `Failed to import schema.ts — resource not served` or
``schema.ts must `export default` a zod schema``.

**Fix** — fix the import error (`pnpm crouton generate --yes` when the generated types are missing) or make
`schema.ts` `export default` the zod schema. Nothing to change if everything loads.

---

## Step 5 — Filter values are coerced; bad values return 400 (behaviour change)

List filters (`?filter=field:value:operator`) on `boolean`, `integer` and `number` fields are converted to
the field type:

| Before                                        | After                                  |
|-----------------------------------------------|----------------------------------------|
| `active:true:equals` → 500 from Prisma        | works (`true`)                          |
| `active:yes:equals`                           | **400** `must be true or false`         |
| `year:abc:equals`                             | **400** `must be a number`              |
| `year:2020` (default `contains`) on Int       | treated as `equals`                     |
| `year:2020:not_contains` on Int               | treated as `not_equals`                 |

Filter allowlist (`operations.findAll.filter`) is now checked against the **client's** filters only;
filters added by `beforeFindAll` are trusted and no longer need to be in the allowlist.

**Detect** — frontend or API clients that build filter strings by hand:

```bash
grep -rn ":contains\|:equals\|filter=" --include='*.ts' --include='*.vue' apps libs 2>/dev/null | grep -v node_modules
```

**Fix** — send `true`/`false` and numeric strings for non-text fields. If you added fields to
`operations.findAll.filter` only so a `beforeFindAll` hook could filter on them, you may remove them
(optional; tightens the public API).

---

## Step 6 — Generated Prisma client is no longer a workspace package (scaffolded Nx apps)

Prisma rewrites the generated client's `package.json` on every `prisma generate`, which invalidated the
pnpm lockfile (CI needed `--no-frozen-lockfile` and stub packages). From 0.2.0 the client is resolved through
the existing `tsconfig.base.json` path alias only.

**Detect**

```bash
grep -rn "generated-.*-client\": \"workspace" --include=package.json . | grep -v node_modules
```

Skip this step when nothing is found.

**Several crouton projects in one workspace?** Repeat every item below per `<prefix>`: each app
`package.json`, each `'!<prefix>/generated/*/client'` exclusion, each committed `types/package.json` and each
Dockerfile.

**Fix** — apply in this order (removing the dependency before excluding the folder, otherwise
`pnpm install` fails on an unresolvable `workspace:*`):

1. **Every app `package.json`** — remove `"@<name>/generated-<ds>-client": "workspace:*"`. Add
   `"@prisma/client-runtime-utils": "^7.0.0"` next to `@prisma/client` in the backend app and in the root
   `package.json`.
2. **`pnpm-workspace.yaml`** — after the `generated/**` glob add an exclusion:
   ```yaml
   packages:
     - <prefix>/apps/*
     - <prefix>/generated/**
     - '!<prefix>/generated/*/client'
   ```
   (no prefix: `- '!generated/*/client'`).
3. **`.gitignore`** — replace the bare `generated` line with:
   ```gitignore
   **/generated/*/client/
   **/generated/*/types/*
   !**/generated/*/types/package.json
   ```
   then commit `<prefix>/generated/<ds>/types/package.json` (`git add -f` if it was ignored).
4. **Delete** `<prefix>/generated/<ds>/client/package.json` if it is tracked in git (`git rm --cached`).
5. **CI** (`.github/workflows/ci.yml`) — replace the `install-command` stub block with:
   ```yaml
   install-command: |
     pnpm install --frozen-lockfile
     DATABASE_URL=postgresql://ci:ci@localhost:5432/ci pnpm crouton generate --yes
   ```
   (keep `--project <prefix>` if it was there). `crouton generate` (cli ≥ 0.2.0) only runs `prisma generate`;
   don't use `crouton update resources --skip-pull` here — it still rewrites resources, translations and agent files.
6. **Dockerfiles**
   - Dev / frontend Dockerfile: `COPY --parents … generated/*/package.json` →
     `COPY --parents … generated/*/types/package.json`.
   - Prod Dockerfile, deps stage: delete the `RUN mkdir -p …/client … echo '{"name":…}'` stub block; copy
     `generated/*/types/package.json` alongside `apps/*/package.json`; install with `--frozen-lockfile`.
   - Prod Dockerfile, build stage: delete the `sed -i 's/"name": "prisma-client-…` line and the
     `RUN pnpm install --no-frozen-lockfile` re-link after `prisma generate`.
   - Prod Dockerfile, runtime stage: add next to the existing `generated/client` copy:
     ```dockerfile
     COPY --from=build /app/<prefix>/generated/<ds>/client ./node_modules/@<name>/generated-<ds>-client
     ```
7. **`.dockerignore`** — if it ignores `generated`, re-include the types `package.json`, otherwise the new
   `COPY` lines fail:
   ```
   **/generated/*/client
   **/generated/*/types/*
   !**/generated/*/types/package.json
   ```
8. **Hand-written CI** (no `install-command` stub block): add a generate step after install and before
   `build` — the generated client and types are no longer in the repo or the lockfile.
9. Run `pnpm install` and commit the updated `pnpm-lock.yaml`.

On `0.2.0-rc.0`, generated zod types imported the bare `@prisma/client`, which the path alias doesn't cover
(`Cannot find module '.prisma/client/default'`). Fixed after rc.0: re-run `prisma generate` and drop any symlink
or `sed` workaround for it.

Reference: a freshly scaffolded project (`pnpm create @ghentcdh/crouton`) shows the target layout.

---

## Step 7 — `schema.prisma`: `zodOutput` → `output` (optional)

The `crouton-prisma` generator now takes Prisma's standard `output`. `zodOutput` still works.

**Rename** the key, keeping its value — don't just delete `zodOutput`. Without either key the generator falls back
to `./generated/types` relative to the schema folder (`prisma/<ds>/generated/types`), and imports of the
generated types break without an error.

```prisma
generator crouton {
  provider = "crouton-prisma"
  output   = "../../generated/default/src"   // was: zodOutput = "…"
}
```

**Detect**: `grep -rn "zodOutput" --include=schema.prisma .`

---

## Step 8 — CLI: `--database` → `--datasource` (deprecation)

`crouton create resource --database <name>` is now `--datasource <name>` (`-d` unchanged). The old flag is a
hidden alias. Update scripts / docs that pass `--database`.

**Detect**: `grep -rn "\-\-database" --include='*.json' --include='*.sh' --include='*.md' --include='*.yml' . | grep -v node_modules`

---

## Step 9 — Frontend form behaviour (`@ghentcdh/crouton-vue`)

Only relevant if you have **custom renderers, custom tests, or code that reads form values**.

| Change | Impact | Action |
|---|---|---|
| Cleared values in API-backed forms are `null` (date, dateRange, select, toggle, number, autocomplete). Non-API forms keep `undefined`. | Server now receives `null` on autosave PATCH and clears the column. | Custom `beforeWrite` hooks / validation that treat `null` as "not sent" must handle it. |
| `select` and `multiSelect` renderer rank 11 → **13**. | A custom renderer registered for `format: 'select'` / `'multiSelect'` at rank ≤ 13 is no longer picked. | Raise the custom renderer's rank to ≥ 14. |
| `multiSelect` stores a real array when the schema type is `array`; only string columns still get a JSON string. | Code that `JSON.parse`s a multiSelect value from a `Json`/array column breaks. | Accept arrays. |
| `dateRange` stores an object when the schema type is `object`; string columns still get JSON. | Same as above. | Accept objects. |
| Validation messages: unknown issues fall back to zod's message instead of the bare code; new messages for number min/max, integer, format/pattern. | Snapshot / text assertions on error messages. | Update expected strings. |
| `aria-label` on lib inputs is now the **label**, not the field id. `SelectWrapper` no longer renders `role="select"`. Control wrappers carry `data-control-id="<id>"`. | Playwright selectors `getByRole(…, { name: '<fieldId>' })` and `[role="select"]` stop matching. | Select by visible label (`getByRole('textbox', { name: 'Title' })`) or scope by id: `page.locator('[data-control-id="title"]').getByRole('textbox')`. |
| Inline `options` on select / multiSelect / autocomplete no longer require an `HttpClient`. | none | — |
| Layout `component` items receive props `data`, `readonly`, `schema`, `uischema`, plus static `props` from `resource.json`. | A custom component declaring a prop with one of these names gets a new value. | Rename the conflicting prop. |
| Sidebar leaf has `route` (API mount point); `useCrouton().routeOf(id)` added; `getFormDefById(name)` resolves via route. | Resources where `route` ≠ `name` now load correctly. | Remove any app workaround that mapped name → route. |
| Admin header title goes through i18n key `admin.title` (`'{title} Admin'`). | Custom translations can override it. | Optional. |

**Detect**

```bash
grep -rn "rankWith(1[0-3], .*[Ss]elect\|role=\"select\"\|\[role=select\]\|getByRole(.*name: *'[a-z][A-Za-z]*'" \
  --include='*.ts' --include='*.vue' apps libs 2>/dev/null | grep -v node_modules
```

---

## Step 10 — Default free-text search only covers text columns (behaviour change)

Without an explicit `operations.findAll.search`, `?q=` used to search almost every column. A number, boolean or
enum column in that list made Prisma throw, so `?q=` returned **500**. Now the fallback only searches text columns:
`fieldInput.type` `string` / `textarea` / `markdown`, `type: "string"` without a format, or an untyped column whose
Prisma field is a `String`.

| Column | Before | Now |
|---|---|---|
| `string` / `textarea` / `markdown`, Prisma `String` | searched | searched |
| `fieldInput.type: "select"` on a `String` column | searched | **skipped** (a select may be an enum) |
| number, boolean, enum, date | searched → 500 | skipped |
| untyped column in a **sub-resource** table | searched | **skipped** (no Prisma schema to type it) |

`search: []` now explicitly disables search.

**Detect**: resources without an explicit search list:

```bash
grep -rL '"search"' --include=resource.json . | grep -v node_modules
```

**Fix**: for a listed resource whose search box should match a `select` column or a sub-resource column, declare
the list explicitly:

```json
{ "operations": { "findAll": { "search": ["title", "status"] } } }
```

---

## Step 11 — CLI: exit codes and `--dry-run` (behaviour change)

Matters for CI jobs and scripts that call the CLI.

| Change | Before | Now |
|---|---|---|
| Several projects under `--cwd`, no `--project`, stdin is not a TTY (CI, scripts, agents) | picker hangs or cancels, exit 0 | fails: *Multiple crouton projects … Pick one with --project &lt;name&gt;*, exit 1 |
| A cancelled `update resources` / `create resource` / `create datasource` (Ctrl+C, or a failed `db pull`) | exit 0 | exit 1 |
| `update resources --dry-run` | ran `prisma db pull + generate` and rewrote `schema.prisma` (left a `.bak`) | writes nothing: skips pull/generate and plans against the current `schema.prisma` |
| `update resources --dry-run` without a `crouton.json` | scaffolded one | error: run without `--dry-run` first |
| `fieldInput.type: "text"` | runtime accepted it, `crouton validate` rejected it | legacy alias of `string`; `crouton migrate` rewrites it |

**Detect**: CLI calls in CI/scripts without `--project` in a multi-project workspace:

```bash
grep -rn "crouton \(validate\|update\|migrate\|generate\|create\)" .github scripts package.json 2>/dev/null | grep -v -- "--project"
```

**Fix**: add `--project <prefix>` to each listed call (single-project workspaces need nothing). A dry run no
longer refreshes the schema from the database — run `crouton update resources` without `--dry-run` (or
`prisma db pull`) when you need that.

---

## Step 12 — `useResourcesById` / `useResourcesByUri` (frontend)

Both composables return the **table controller** (`data`, `page`, `loading`, `onSort`, `onUpdatePage`, `edit`,
`view`, `reload`, …) in a `Ref` that is `undefined` until the resource definition loads. `useResourcesById` used to
stay `null` forever. Older docs promised CRUD methods (`findAll`, `findOne`, `create`, `save`, `delete`); those were
never on these composables.

**Detect**:

```bash
grep -rn "useResourcesBy\(Id\|Uri\)" --include='*.ts' --include='*.vue' apps libs 2>/dev/null | grep -v node_modules
```

**Fix**: read the controller through `.value` (`books.value?.reload()`). For plain CRUD calls use `useResourceApi`:

```ts
const bookApi = await useResourceApi('book');
await bookApi.findAll({ page: 1, pageSize: 20 });
await bookApi.getOneById('42');
```

---

## Step 13 — Layout titles are translatable (apps with `i18n`)

Layout `title` / `label` texts in `layout.form` / `layout.view` (`group`, `collapse`, `horizontal`, `tabs`, `custom`
nodes and component items) were always shown as written. They now go through the translation bundle under
`resources.<name>.layout.<slug>`; the slug is the English text lowercased with every run of other characters turned
into `_` (`"General info"` → `general_info`). Missing keys fall back to the original text, so nothing changes until
you translate them. A `titleKey` title comes from record data and is not translated.

**Detect**: `grep -n '"i18n"' crouton.json` — skip this step without i18n.

**Fix**: seed the new keys, then fill in the non-default languages:

```bash
pnpm crouton update translations --dry-run   # lists the new resources.<name>.layout keys
pnpm crouton update translations
```

---

## Step 14 — New, opt-in features (no action needed)

**Fields**

- `fieldInput.type: "color"` — native color picker next to a hex input; tables and views show a swatch.
- `fieldInput.errorMessage` (all field inputs) replaces the validation text; `fieldInput.clearable` on `string`
  inputs.
- `relation.displayKey` on a relation column (column-level `displayKey` still wins).

**Layout**

- `{ "type": "tabs", "items": [ { "type": "group", "title": "General", "items": [...] }, ... ] }` — one tab per
  child, one form and one Save; tabs holding invalid fields get an error badge; `"props": { "syncQuery": "tab" }`
  keeps the active tab in the route query. Register your own `Tabs` in `customComponents` to replace it.
- `{ "type": "custom", "component": "<Name>", "items": [...] }` — a component from `customComponents` renders the
  children (steppers, side-by-side panes, …).
- `props` on layout `component` items.

**Tables**

- `layout.table.download: { "csv": true, "fileName": "books" }`, or `rules.tableDownload.csv` in `crouton.json`
  as the global default (per table wins): a **Download CSV** button exporting all pages with the current
  filter/search/sort. `downloadCsv` / `DownloadCsvButton` from `@ghentcdh/crouton-vue` do the same on custom pages.
- `layout.table.rowClick: "edit" | "view"` now opens the record (it had no effect on resource tables).
- Relation cells show a small link icon, so linked values stand out from plain text (visual only).
- manyToOne relation on its own FK column (`authorId`) shows the related record in tables.

**Actions and API**

- Action procedures get `{ data, request }` as last argument — `(prisma, ctx)` for table actions,
  `(prisma, recordId, ctx)` for row actions — so a table action's static `data` reaches its procedure (one
  procedure can serve several buttons). Existing procedures need no change.
- Per-operation `security` is now kept in resource definitions (was dropped).

**Auth**

- `CroutonPlugin(api, { requireLogin })` — `false`, or `(path) => boolean`, lets public pages load without logging
  in; a 401 from the API still starts the login.
- `useAuth().user.picture` — the login provider's profile photo URL (Google and OIDC providers that send a
  `picture` claim; http(s) only; empty for Microsoft). Users already logged in get it after their next login.
- `signSession`, `verifySession` and `getSessionSecret` are exported from `@ghentcdh/crouton-api`. If your app
  copied the session JWT logic (issuer/audience `crouton`, HS256, `CROUTON_AUTH_SECRET`, `CROUTON_SESSION_TTL`) to
  issue its own tokens, replace the copy with these.

**CLI**

- `crouton generate` — CI-safe `prisma generate` without `db pull` (used in Step 15).
- `crouton update resources` auto-renames relation fields that collide with a scalar column
  (`revisionStatus` → `revisionStatusRef`) and recovers from an invalid `schema.prisma` with
  `db pull --force` (previous `.bak` kept). Check the log for renamed fields and update any code that used
  the old relation field name.
- `normalize-schema.json` renames accept `{ "to": "…", "relationOnly": true }`.

---

## Step 15 — Security defaults (breaking)

Several defaults changed to secure-by-default (see `CHANGELOG.md` → "Security hardening"). Do each sub-step.

### 15a — Resources are no longer public by default

**Detect:** an auth provider / `security` config exists, and some `resource.json` has no `security` block:

```bash
grep -L '"security"' $(git ls-files '*resource.json')
```

**Apply:** those routes now need a logged-in user (403/401 otherwise). Add `security` to each resource, or — only
if the app is intentionally open — set `"defaultSecurity": { "public": true }` in the auth provider config. Prefer
per-resource `{ "public": true }` for the few public resources.

### 15b — Filters and sorts are limited to declared columns

**Detect:** clients (frontend code, scripts, other services) that send `?filter=` or `?sort=` on fields not listed
in a resource's `columns`, or on relation paths (`author.name`):

```bash
grep -rnE "filter=|:equals|:contains|sort=" --include=*.ts --include=*.vue src apps 2>/dev/null
```

**Apply:** add the field as a column, or list it (relation paths in full) in `operations.findAll.filter`. An
undeclared filter now returns `400 Filter field not allowed: <field>`; an undeclared sort is ignored.

### 15c — `pageSize` max 10000

**Detect:** `grep -rn "pageSize" src apps` for values above 10000. **Apply:** page through results instead.

### 15d — Auth

- Upgrade **frontend and backend together**: server-side OAuth2 login now requires the `state` the frontend sends.
- `roles.byEmail` now requires `email_verified === true`. Microsoft Entra usually omits that claim — use
  `rolesClaim` there.
- Keycloak: tokens must be issued to the configured client (`azp`, or `aud` containing the client id).

### 15e — Frontend links and Markdown toolbar

- Link actions / link cells only follow relative, `http(s)`, `mailto` and `tel` URLs; anything else is ignored.
- Markdown toolbar `actions[].label` is rendered as plain text. Replace HTML labels (`<b>B</b>`) with text plus
  an optional `class`.

### 15f — Backend `main.ts` / `app.module.ts` (scaffolded apps)

New scaffolds ship CORS off by default, `helmet` and a rate limit. Existing apps keep their own `main.ts`; port it:

```ts
import helmet from 'helmet';
// main.ts
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
const corsOrigins = (process.env.CORS_ORIGINS ?? '').split(',').map((o) => o.trim()).filter(Boolean);
if (corsOrigins.length) app.enableCors({ origin: corsOrigins }); // replaces app.enableCors()
```

```ts
// app.module.ts — imports / providers
ThrottlerModule.forRoot([{ ttl: 60_000, limit: Number(process.env.RATE_LIMIT_PER_MINUTE) || 600 }]),
providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
```

Add `helmet` and `@nestjs/throttler` to the backend `package.json`. Behind a reverse proxy set `TRUST_PROXY=1`. If
the frontend is served from another origin than the API, set `CORS_ORIGINS`. Never set `CROUTON_SCHEMA_EDITOR` on a
reachable host.

---

## Step 16 — Verify

```bash
pnpm install --frozen-lockfile
pnpm crouton generate --yes
pnpm nx run-many -t lint typecheck build
```

Then run `pnpm crouton validate` — it must report 0 issues (and exit 0).

Start the backend and confirm: no `resource not served` errors (check `/crouton/status.json` too: load errors are
listed there, not always in the log), a delete works, a list with a boolean filter works, a nested
`/<parent>/:id/<child>` list returns rows, and `?q=<text>` on a list returns 200. Logged out, a resource
without `security` returns 401/403.
