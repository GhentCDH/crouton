## [Unreleased] — Breaking changes

### 💥 Security hardening — secure defaults

crouton's defaults are the security boundary for every app built with it, so several defaults changed. Upgrade
steps: [migrate-to-0.2.0.md → Step 15](./migrate-to-0.2.0.md#step-15--security-defaults-breaking).

- **💥 Fail-closed authorization** ([#710](https://github.com/GhentCDH/crouton/pull/710)): once security is configured, a resource route without `security` requires `authenticated` (was public). Opt out per resource or via `defaultSecurity` with `{ "public": true }`. App guards are resolved from DI (constructor dependencies work). Dev editor endpoints are guarded too.
- **Object-level fixes** ([#710](https://github.com/GhentCDH/crouton/pull/710)): child update is scoped by the parent FK (cross-parent IDOR); child bodies and schema-less resources are whitelisted to writable columns; the parent FK never comes from the client.
- **💥 `pageSize` max 10000** ([#710](https://github.com/GhentCDH/crouton/pull/710)): larger values → 400.
- **💥 Filter/sort allow-list by default** ([#717](https://github.com/GhentCDH/crouton/pull/717)): without `operations.findAll.filter`, clients can filter only on declared (and calculated) columns, and sort only on declared columns; relation paths must be listed in full. Child list filters are checked against the child's fields.
- **💥 OAuth2 `state` binding** ([#712](https://github.com/GhentCDH/crouton/pull/712)): server-side login is bound to the browser that started it — upgrade frontend and backend together.
- **💥 `roles.byEmail` requires `email_verified === true`** ([#712](https://github.com/GhentCDH/crouton/pull/712)); use `rolesClaim` for Microsoft Entra.
- **Token checks** ([#712](https://github.com/GhentCDH/crouton/pull/712)): Keycloak tokens must be issued to the configured client (`azp`/`aud`); asymmetric algorithms only; a verifier outage → 503 instead of silently anonymous.
- **💥 Browser/XSS** ([#713](https://github.com/GhentCDH/crouton/pull/713)): link actions and link cells only accept relative, `http(s)`, `mailto` and `tel` URLs; `window.open` uses `noopener,noreferrer`; Markdown toolbar `label` is plain text (no `v-html`); CSV export neutralizes formula cells.
- **CLI injection** ([#714](https://github.com/GhentCDH/crouton/pull/714)): `create-crouton` validates `--prefix` and the project name; `create datasource` validates `--name`/`--url-env` flags; `serializeSchemaTs` rejects unsafe names.
- **Scaffolded backends** ([#715](https://github.com/GhentCDH/crouton/pull/715)): CORS off unless `CORS_ORIGINS` is set, `helmet`, per-IP rate limit (`RATE_LIMIT_PER_MINUTE`, default 600/min), `TRUST_PROXY`. Startup warning when `CROUTON_SCHEMA_EDITOR` runs without auth.
- **Repo hygiene** ([#716](https://github.com/GhentCDH/crouton/pull/716), [#718](https://github.com/GhentCDH/crouton/pull/718)): `.env` ignored, `minimumReleaseAge: 1440`, scarf telemetry disabled, transitive advisory overrides (`pnpm audit`: 0 high), `SECURITY.md` "Secure defaults".

### 🔐 Google + Microsoft login, login chooser, app logo

- **Server-side login works end to end** for `google`, `microsoft`, `keycloak`, `auth0`, `oidc` when `<PROVIDER>_CLIENT_SECRET` + `<PROVIDER>_CALLBACK_URL` are set: the backend verifies the provider token and issues a crouton-signed session JWT, returned to `/auth/callback` in the URL fragment (was `?access_token=` in the query, never read by the frontend).
- **New env:** `CROUTON_AUTH_SECRET` (required once any provider has server-side login — startup fails without it), `CROUTON_SESSION_TTL` (default `8h`), `MICROSOFT_TENANT` (default `common`).
- **Stricter token checks:** Google and Microsoft tokens must have `aud` = client id; Microsoft multi-tenant tokens are matched against their own `tid` (previously every Microsoft token failed the fixed `common` issuer).
- **💥 `roles.allowedDomains` is now enforced** (was documented as not enforced). `roles.byEmail` works for every provider, not only `google`.
- **Login chooser:** with several providers, `CroutonPlugin` shows `/auth/login` with one button per provider. A single provider still redirects automatically. A provider with server-side env now logs in through the backend instead of browser PKCE.
- **`logo`** in `crouton.json`: shown on the login screen, served in `GET /_app/layout`, `useCrouton().logo`, `ShellComponent` `logo` prop.

### 💥 Breaking: layout `controls` → `items`, `actions` → `rowActions`

- Every layout node now has a single **`items`** list (replaces the separate `controls` and `items` lists). Order is preserved — components, fields, and nested nodes can be freely interleaved.
- Table-specific settings (`rowActions`, `tableActions`, `searchFields`, `filterFields`, `title`/`label`) now live on the **`type: "table"` node**, not on a wrapper grid.
- `actions` is renamed to **`rowActions`** (per-record actions). The compiled `/schemas` output renames `Table.options.actions` → `Table.options.tableActions`.
- `schemaVersion` stays **1**: the layout rename ships as `crouton migrate` codemods, not a version bump.
- A table node with `title` or `label` renders a heading above the table.
- **Migration:** use [migrate-to-next-alpha.md](./migrate-to-next-alpha) with an AI assistant to migrate existing resources.

**Bug fix:** `sortable`/`defaultSort` on columns inside a wrapper table layout are now honoured (were silently ignored before).

### 💥 Breaking: view config keys `json_schema`/`ui_schema` → `data`/`ui`

- The compiled `ViewConfig` (`crouton-core`) and the `views` prop of `CroutonForm` now use **`data`** (JSON schema) and **`ui`** (UI schema). The `json_schema`/`ui_schema` aliases are removed.
- The `/schemas` and `/definition` wire payloads already used `data`/`ui` and are unchanged.
- **Migration:** replace `json_schema` → `data` and `ui_schema` → `ui` wherever you build a `views`/`ViewConfig` object by hand (custom layout builders, hand-written `views` props).

### 💥 Breaking: compiled `valueLabelColumns` removed

- `CompiledResource` and `CompiledSubResourceConfig` no longer store a pre-projected `valueLabelColumns` list. The compiled configs now carry the real (enriched) `columns` array instead — `compileResource` explicitly emits the enriched columns, and sub-resource configs gain a `columns` field.
- The `{value, label}` envelope behaviour is unchanged: the API repositories derive the list at request time via the new **`resolveValueLabelColumns(config.columns)`** helper (exported from `@ghentcdh/crouton-core`, memoized per column array).
- **Migration:** if you read `valueLabelColumns` off a compiled resource, call `resolveValueLabelColumns(config.columns)` instead.

---

## 0.0.1-alpha.1 (2026-06-23)

### 🚀 Features

- create api for the framework ([431de17](https://github.com/GhentCDH/crouton/commit/431de17))
- add crouton-vue ([6a3c3c5](https://github.com/GhentCDH/crouton/commit/6a3c3c5))
- add table actions ([b122dc4](https://github.com/GhentCDH/crouton/commit/b122dc4))
- add support for relation deep including ([624d1af](https://github.com/GhentCDH/crouton/commit/624d1af))
- cleanup styling ([6de416a](https://github.com/GhentCDH/crouton/commit/6de416a))
- update relation buttons ([bebb486](https://github.com/GhentCDH/crouton/commit/bebb486))
- cleanup the code ([73c7c65](https://github.com/GhentCDH/crouton/commit/73c7c65))
- overflow button ([de58d2f](https://github.com/GhentCDH/crouton/commit/de58d2f))
- update relation loaders ([5de7172](https://github.com/GhentCDH/crouton/commit/5de7172))
- add crouton cli ([51b1ed1](https://github.com/GhentCDH/crouton/commit/51b1ed1))
- support enum ([#3](https://github.com/GhentCDH/crouton/pull/3), [#46](https://github.com/GhentCDH/crouton/issues/46))
- add crouton forms vue ([#4](https://github.com/GhentCDH/crouton/pull/4))
- support multiple datasources ([#5](https://github.com/GhentCDH/crouton/pull/5))
- crouton sidebar configuration ([#6](https://github.com/GhentCDH/crouton/pull/6))
- crouton sidebar configuration ([b801a90](https://github.com/GhentCDH/crouton/commit/b801a90))
- improve filters ([#7](https://github.com/GhentCDH/crouton/pull/7))
- #34 add date range field for texts ([#8](https://github.com/GhentCDH/crouton/pull/8), [#34](https://github.com/GhentCDH/crouton/issues/34))
- custom renderes and title from config file ([#10](https://github.com/GhentCDH/crouton/pull/10))
- #11 add afterwrite hook ([#12](https://github.com/GhentCDH/crouton/pull/12), [#11](https://github.com/GhentCDH/crouton/issues/11), [#47](https://github.com/GhentCDH/crouton/issues/47))
- auto save form fields on edit ([#15](https://github.com/GhentCDH/crouton/pull/15))
- support custom rendering ([#20](https://github.com/GhentCDH/crouton/pull/20), [#29](https://github.com/GhentCDH/crouton/issues/29))
- add custom render support ([#26](https://github.com/GhentCDH/crouton/pull/26))
- add page service to crouton ([#30](https://github.com/GhentCDH/crouton/pull/30))
- add sorting on relations ([#31](https://github.com/GhentCDH/crouton/pull/31))

### 🩹 Fixes

- 18 fix form validation ([#27](https://github.com/GhentCDH/crouton/pull/27), [#18](https://github.com/GhentCDH/crouton/issues/18))
- 18 fix form validation frontend ([#29](https://github.com/GhentCDH/crouton/pull/29), [#18](https://github.com/GhentCDH/crouton/issues/18))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene