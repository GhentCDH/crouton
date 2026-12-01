## 0.2.0 (2026-12-01)

### 🚀 Features

- add color field input type ([#630](https://github.com/GhentCDH/crouton/pull/630))
- add support for code-defined resources and fix route handling ([#697](https://github.com/GhentCDH/crouton/pull/697))
- framework security hardening — phase 5 (templates) ([#715](https://github.com/GhentCDH/crouton/pull/715))
- **api:** pass action data and request to procedures ([#616](https://github.com/GhentCDH/crouton/pull/616), [#640](https://github.com/GhentCDH/crouton/pull/640))
- **api:** re-export signSession/verifySession/getSessionSecret ([#643](https://github.com/GhentCDH/crouton/pull/643), [#620](https://github.com/GhentCDH/crouton/issues/620))
- **auth:** keep the provider profile picture in the session ([#619](https://github.com/GhentCDH/crouton/pull/619), [#639](https://github.com/GhentCDH/crouton/pull/639))
- ⚠️  **auth:** framework security hardening — phase 2 ([#712](https://github.com/GhentCDH/crouton/pull/712))
- **cli:** add crouton generate for CI-safe prisma generate ([#601](https://github.com/GhentCDH/crouton/pull/601), [#609](https://github.com/GhentCDH/crouton/pull/609))
- **cli:** excludeTables in data-source.json for update resources ([#650](https://github.com/GhentCDH/crouton/pull/650))
- **codegen:** allow relation-only renames in normalize-schema.json ([#578](https://github.com/GhentCDH/crouton/pull/578), [#540](https://github.com/GhentCDH/crouton/issues/540))
- **core:** table download option + global rules.tableDownload ([#617](https://github.com/GhentCDH/crouton/pull/617), [#632](https://github.com/GhentCDH/crouton/pull/632))
- **create-crouton:** customizable folder layout ([#667](https://github.com/GhentCDH/crouton/pull/667))
- **create-crouton:** note when --db-url skips compose.infra.yml ([#687](https://github.com/GhentCDH/crouton/pull/687), [#680](https://github.com/GhentCDH/crouton/issues/680))
- **create-crouton:** emit agent files on scaffold at workspace root ([#688](https://github.com/GhentCDH/crouton/pull/688), [#678](https://github.com/GhentCDH/crouton/issues/678))
- ⚠️  **crouton-api:** framework security hardening — phase 1 ([#710](https://github.com/GhentCDH/crouton/pull/710))
- **crouton-vue:** mark relation cells with a link icon ([#579](https://github.com/GhentCDH/crouton/pull/579), [#255](https://github.com/GhentCDH/crouton/issues/255))
- **i18n:** translate layout node titles and labels ([#641](https://github.com/GhentCDH/crouton/pull/641))
- **layout:** custom layout nodes via registered components ([#631](https://github.com/GhentCDH/crouton/pull/631))
- **layout:** built-in tabs layout node ([#637](https://github.com/GhentCDH/crouton/pull/637), [#629](https://github.com/GhentCDH/crouton/issues/629))
- **table:** Excel-style column header menu (sort, filter, hide) ([#720](https://github.com/GhentCDH/crouton/pull/720))
- **vue:** requireLogin option so public pages can use CroutonPlugin ([#618](https://github.com/GhentCDH/crouton/pull/618), [#628](https://github.com/GhentCDH/crouton/pull/628))
- **vue:** Download CSV button for tables + downloadCsv helper ([#617](https://github.com/GhentCDH/crouton/pull/617), [#635](https://github.com/GhentCDH/crouton/pull/635))

### 🩹 Fixes

- resolve resource route from name in the frontend ([#565](https://github.com/GhentCDH/crouton/pull/565), [#548](https://github.com/GhentCDH/crouton/issues/548))
- show the related record for a manyToOne on its FK column ([#570](https://github.com/GhentCDH/crouton/pull/570), [#549](https://github.com/GhentCDH/crouton/issues/549))
- pass record, readonly and props to layout component items ([#577](https://github.com/GhentCDH/crouton/pull/577), [#545](https://github.com/GhentCDH/crouton/issues/545))
- framework security hardening — phase 4 (CLI injection) ([#714](https://github.com/GhentCDH/crouton/pull/714))
- ⚠️  framework security hardening — phase 3 (browser/XSS) ([#713](https://github.com/GhentCDH/crouton/pull/713))
- **api:** run beforeFindAll/afterFindAll on sub-resource lists ([#562](https://github.com/GhentCDH/crouton/pull/562), [#555](https://github.com/GhentCDH/crouton/issues/555))
- **api:** pass request context to embedded custom repositories ([#563](https://github.com/GhentCDH/crouton/pull/563), [#556](https://github.com/GhentCDH/crouton/issues/556))
- **api:** stop warning when a custom resource sets source.datasource ([#572](https://github.com/GhentCDH/crouton/pull/572), [#547](https://github.com/GhentCDH/crouton/issues/547))
- **api:** don't serve resources whose hooks fail to import ([#575](https://github.com/GhentCDH/crouton/pull/575), [#574](https://github.com/GhentCDH/crouton/issues/574))
- **api:** coerce filter values to the field type ([#576](https://github.com/GhentCDH/crouton/pull/576), [#557](https://github.com/GhentCDH/crouton/issues/557))
- **api:** run beforeWrite before delete ([#587](https://github.com/GhentCDH/crouton/pull/587), [#582](https://github.com/GhentCDH/crouton/issues/582))
- **api:** don't allowlist-check filters added by beforeFindAll ([#588](https://github.com/GhentCDH/crouton/pull/588), [#585](https://github.com/GhentCDH/crouton/issues/585))
- **api:** inject dev controller registries by explicit token ([#596](https://github.com/GhentCDH/crouton/pull/596), [#603](https://github.com/GhentCDH/crouton/pull/603))
- **api:** record schema.ts load failures and share one module loader (#595, #600) ([#607](https://github.com/GhentCDH/crouton/pull/607), [#595](https://github.com/GhentCDH/crouton/issues/595), [#600](https://github.com/GhentCDH/crouton/issues/600))
- **api:** compare calculated-column ids as text on postgres ([#654](https://github.com/GhentCDH/crouton/pull/654), [#660](https://github.com/GhentCDH/crouton/pull/660))
- **build:** typecheck workspace packages against source, not dist ([#566](https://github.com/GhentCDH/crouton/pull/566))
- **cli:** update resources --dry-run writes nothing ([#626](https://github.com/GhentCDH/crouton/pull/626), [#622](https://github.com/GhentCDH/crouton/issues/622))
- **cli:** no project picker without a TTY; cancel exits non-zero ([#624](https://github.com/GhentCDH/crouton/pull/624), [#627](https://github.com/GhentCDH/crouton/pull/627))
- **codegen:** recover from invalid schema in update resources ([#550](https://github.com/GhentCDH/crouton/pull/550), [#541](https://github.com/GhentCDH/crouton/issues/541))
- **codegen:** rename relation fields that collide with scalar columns ([#552](https://github.com/GhentCDH/crouton/pull/552), [#539](https://github.com/GhentCDH/crouton/issues/539))
- **core:** keep per-operation security in resource definitions ([#559](https://github.com/GhentCDH/crouton/pull/559), [#553](https://github.com/GhentCDH/crouton/issues/553))
- **core:** keep relation keys out of create/update schemas ([#589](https://github.com/GhentCDH/crouton/pull/589), [#584](https://github.com/GhentCDH/crouton/issues/584))
- **core:** apply column defaults on create ([#583](https://github.com/GhentCDH/crouton/pull/583), [#586](https://github.com/GhentCDH/crouton/pull/586))
- **core:** treat fieldInput type "text" as legacy alias of string ([#599](https://github.com/GhentCDH/crouton/pull/599), [#606](https://github.com/GhentCDH/crouton/pull/606))
- **core:** limit default free-text search to text columns ([#605](https://github.com/GhentCDH/crouton/pull/605), [#594](https://github.com/GhentCDH/crouton/issues/594))
- **core:** put option values enum on items for an array column ([#695](https://github.com/GhentCDH/crouton/pull/695))
- **create-crouton:** keep generated Prisma client out of pnpm workspace ([#567](https://github.com/GhentCDH/crouton/pull/567), [#543](https://github.com/GhentCDH/crouton/issues/543))
- **create-crouton:** drop dead enumsFile from app.module templates ([#659](https://github.com/GhentCDH/crouton/pull/659), [#661](https://github.com/GhentCDH/crouton/pull/661))
- **create-crouton:** generate Prisma client on dev backend start ([#655](https://github.com/GhentCDH/crouton/pull/655), [#662](https://github.com/GhentCDH/crouton/pull/662))
- **create-crouton:** warn when a localhost db url is used with Docker ([#658](https://github.com/GhentCDH/crouton/pull/658), [#664](https://github.com/GhentCDH/crouton/pull/664))
- **create-crouton:** show full output when update resources fails ([#657](https://github.com/GhentCDH/crouton/pull/657), [#665](https://github.com/GhentCDH/crouton/pull/665))
- **create-crouton:** scope project packages by --prefix project name ([#683](https://github.com/GhentCDH/crouton/pull/683), [#673](https://github.com/GhentCDH/crouton/issues/673))
- **create-crouton:** quiet db pull failure, no stray schema.prisma.bak ([#685](https://github.com/GhentCDH/crouton/pull/685), [#675](https://github.com/GhentCDH/crouton/issues/675), [#676](https://github.com/GhentCDH/crouton/issues/676))
- **create-crouton:** make scaffolded projects pass typecheck ([#669](https://github.com/GhentCDH/crouton/pull/669), [#672](https://github.com/GhentCDH/crouton/issues/672), [#677](https://github.com/GhentCDH/crouton/issues/677))
- **create-crouton:** omit FRONTEND_PORT from .env without frontend ([#693](https://github.com/GhentCDH/crouton/pull/693), [#691](https://github.com/GhentCDH/crouton/issues/691))
- **create-crouton:** keep pnpm store on the node_modules volume ([#694](https://github.com/GhentCDH/crouton/pull/694), [#696](https://github.com/GhentCDH/crouton/pull/696))
- ⚠️  **crouton-api:** restrict client filter/sort to declared columns ([#717](https://github.com/GhentCDH/crouton/pull/717))
- **crouton-cli:** ship agent-docs with the CLI, drop stale skill version ([#684](https://github.com/GhentCDH/crouton/pull/684), [#674](https://github.com/GhentCDH/crouton/issues/674), [#679](https://github.com/GhentCDH/crouton/issues/679))
- **crouton-codegen:** list all projects in root agent files when several share it ([#692](https://github.com/GhentCDH/crouton/pull/692), [#690](https://github.com/GhentCDH/crouton/issues/690))
- **crouton-core:** tolerate legacy `id` and unknown column keys ([#653](https://github.com/GhentCDH/crouton/pull/653), [#652](https://github.com/GhentCDH/crouton/issues/652))
- **crouton-core:** strip moved column keys instead of failing parse ([#699](https://github.com/GhentCDH/crouton/pull/699))
- **crouton-forms-vue:** stop validating hint flashing and shifting layout ([#707](https://github.com/GhentCDH/crouton/pull/707))
- **crouton-vue:** make admin header title translatable ([#573](https://github.com/GhentCDH/crouton/pull/573), [#544](https://github.com/GhentCDH/crouton/issues/544))
- **crouton-vue:** keep CroutonForm props reactive in form logic ([#701](https://github.com/GhentCDH/crouton/pull/701))
- **crouton-vue:** stop form scroll wrappers clipping focus ring ([#704](https://github.com/GhentCDH/crouton/pull/704))
- **crouton-vue:** accept resource input shape in registerJsonResource ([#706](https://github.com/GhentCDH/crouton/pull/706))
- **deps:** override cross-spawn to ^7.1.0 ([#724](https://github.com/GhentCDH/crouton/pull/724))
- **forms-vue:** persist cleared values in API forms; inline selects need no http ([#558](https://github.com/GhentCDH/crouton/pull/558))
- **forms-vue:** resolve autocomplete label for non-id valueKey ([#611](https://github.com/GhentCDH/crouton/pull/611), [#625](https://github.com/GhentCDH/crouton/pull/625))
- **lint:** ignore tsup temp config files ([#709](https://github.com/GhentCDH/crouton/pull/709))
- **migrate:** handle legacy display object and duplicated relation keys ([#598](https://github.com/GhentCDH/crouton/pull/598), [#608](https://github.com/GhentCDH/crouton/pull/608))
- **prisma:** log the real types path in prisma generate ([#569](https://github.com/GhentCDH/crouton/pull/569))
- **prisma:** import Prisma from the generated client in zod types ([#597](https://github.com/GhentCDH/crouton/pull/597), [#604](https://github.com/GhentCDH/crouton/pull/604))
- **prisma:** skip zod generation when the schema has no models ([#656](https://github.com/GhentCDH/crouton/pull/656), [#663](https://github.com/GhentCDH/crouton/pull/663))
- **release:** drop publishConfig alpha tag so stable releases get latest ([#532](https://github.com/GhentCDH/crouton/pull/532))
- **ui-vue:** rowClick edit/view opens the record ([#613](https://github.com/GhentCDH/crouton/pull/613), [#633](https://github.com/GhentCDH/crouton/pull/633))
- **vue:** support apps served under a base path ([#593](https://github.com/GhentCDH/crouton/pull/593), [#592](https://github.com/GhentCDH/crouton/issues/592))
- **vue:** useResourcesById resolves once the definition loads ([#615](https://github.com/GhentCDH/crouton/pull/615), [#634](https://github.com/GhentCDH/crouton/pull/634))

### ⚠️  Breaking Changes

- **crouton-api:** restrict client filter/sort to declared columns  ([#717](https://github.com/GhentCDH/crouton/pull/717))
- framework security hardening — phase 3 (browser/XSS)  ([#713](https://github.com/GhentCDH/crouton/pull/713))
  custom toolbar actions passing HTML labels must use
  `label` text + `class` instead.
  * fix(crouton-vue): neutralise formulas in CSV export
  Cells starting with =, +, -, @, tab or CR are prefixed with ' so spreadsheets
  don't evaluate them (CWE-1236). Plain numbers are left unchanged.
  * docs(plans): security plan — phase 3 status and what shipped
  * docs(plans): security plan — link phase 3 PR #713
  * docs(plans): security plan — phases 1–2 merged, 3–6 in review
  * test(e2e): markdown toolbar renders bold/italic buttons as text
  Covers the v-html → text change: B and I buttons are visible with their
  styling classes, no raw <strong> markup leaks into the toolbar, and clicking
  B still toggles the bold mark."
  M	docs/.vuepress/public/schema/resource.schema.json
  M	docs/.vuepress/public/schema/v1/resource.schema.json
  M	examples/book-collection/e2e/tests/authors/controls/markdown.spec.ts
  M	packages/crouton-core/src/lib/resource/TableAction.schema.ts
  M	packages/crouton-core/src/lib/resource/resource.schema.json
  M	packages/crouton-core/src/lib/resource/resource.schema.v1.json
  M	packages/crouton-core/src/lib/utils/index.ts
  A	packages/crouton-core/src/lib/utils/safe-url.spec.ts
  A	packages/crouton-core/src/lib/utils/safe-url.ts
  M	packages/crouton-forms-vue/src/forms/renderers/controls/readonly/displayValue/LinkValue.vue
  M	packages/crouton-ui-vue/src/collapse/CollapseRow.vue
  M	packages/crouton-ui-vue/src/form/text/Markdown.vue
  M	packages/crouton-ui-vue/src/form/text/MarkdownComponent.properties.ts
  M	packages/crouton-vue/src/csv/csv.spec.ts
  M	packages/crouton-vue/src/csv/csv.ts
  M	packages/crouton-vue/src/resource/resource.actions.ts
  M	plans/plan-crouton-framework-security.md
- **auth:** framework security hardening — phase 2  ([#712](https://github.com/GhentCDH/crouton/pull/712))
  providers that omit email_verified (typically Microsoft
  Entra) no longer get byEmail roles; use rolesClaim instead.
  * fix(auth): pin keycloak tokens to the client and allow-list algorithms
  The keycloak preset validated no audience, so a token minted for any client
  in the realm was accepted. Tokens must now be issued to the configured client
  (azp, or aud containing the client id). jwtVerify also gets an explicit
  asymmetric algorithm allow-list.
  * fix(auth-nest): surface verifier failures instead of swallowing them
  The auth middleware caught every error and continued with req.user unset,
  hiding JWKS outages. Invalid tokens (expired, bad signature, wrong client)
  still continue anonymously and are now logged; verifier failures (JWKS
  unreachable, timeout, unexpected errors) return 503.
  * fix(auth)!: bind server-side OAuth2 logins to the browser with state
  The server login flow sent no OAuth2 state and the frontend adopted any
  #token= from the callback, enabling login CSRF / session fixation. The
  frontend now generates a random state per login (sessionStorage), the
  backend requires it on /login, forwards it as the OAuth2 state, and echoes
  it into the callback fragment; the frontend only stores a token whose state
  it issued. passport-openidconnect gets a stateless store (its default
  needs express-session).
  BREAKING CHANGE: /_app/auth/:provider/login requires ?state= (sent by
  @crouton/auth-vue); update frontend and backend together.
  * docs(auth): document the token model
  * docs(plans): security plan — phase 2 status and what shipped
  * docs(plans): security plan — link phase 2 PR #712"
  M	docs/guide/3.backend/authentication.md
  M	libs/auth-nest/src/lib/auth-middleware.guard.ts
  M	libs/auth-nest/src/lib/auth.controller.ts
  A	libs/auth-nest/src/lib/login-state.ts
  M	libs/auth-nest/src/lib/provider-oauth2.guard.ts
  M	libs/auth-nest/src/lib/strategies/openidconnect.strategy.ts
  M	libs/auth-nest/src/lib/strategy-loader.ts
  M	libs/auth-vue/src/index.ts
  A	libs/auth-vue/src/lib/login-state.spec.ts
  M	libs/auth-vue/src/lib/use-auth.ts
  M	libs/auth/src/lib/claim-mapping.spec.ts
  M	libs/auth/src/lib/claim-mapping.ts
  M	libs/auth/src/lib/presets.ts
  M	libs/auth/src/lib/verifier.spec.ts
  M	libs/auth/src/lib/verifier.ts
  M	packages/crouton-core/agent-docs/3.backend/authentication.md
  M	packages/crouton-vue/src/composables/useCrouton.ts
  M	plans/plan-crouton-framework-security.md
- **crouton-api:** framework security hardening — phase 1  ([#710](https://github.com/GhentCDH/crouton/pull/710))
  apps relying on public-by-default must declare
  `{ "public": true }` per resource or set `security.default` /
  `defaultSecurity` to `{ "public": true }` (logs a startup warning).
  * fix(crouton-api): scope child update by parent foreign key
  updateChild matched only the child id, so PATCH /<parentA>/:id/<child>/:childId
  could modify a child of parentB. Add the parent FK to the where clause, like
  findOneChild/deleteChild (many-to-many children excepted).
  * fix(crouton-api): whitelist child and schema-less write bodies
  Child create/update routes and resources without a Zod schema took the
  raw request body. Bodies are now whitelisted to the declared writable
  columns (computed, creatable/updatable=false and the id on update are
  dropped); child routes additionally never accept the parent FK from the
  client. Non-object bodies are rejected with 400.
  Also asserts that the Zod path strips unknown keys.
  * fix(crouton-core): cap list pageSize at 200
  pageSize had no upper bound and went straight to Prisma take/skip, so
  ?pageSize=1000000000 was an easy DoS. RequestSchema now rejects values above
  MAX_PAGE_SIZE (400). crouton-vue loadAll pages at the cap.
  * fix(crouton-api): resolve security guards without ModuleRef
  Injecting ModuleRef into CroutonSecurityGuard failed at boot in the
  example app (UnknownDependenciesException). The SecurityGuardRegistry
  is now provided via useFactory that injects the guard classes, so it
  holds the container-built instances and the guard needs no ModuleRef.
  * fix(crouton-core): raise MAX_PAGE_SIZE to 10000
  200 was too tight for existing clients. loadAll keeps its 500-row pages.
  * docs(plans): security plan — phase 1 status and what shipped"
  M	docs/guide/2.resources/layout.md
  M	docs/guide/2.resources/security.md
  M	examples/book-collection/apps/backend/src/app/auth-providers/dev/auth-provider.json
  M	packages/crouton-api/src/lib/crouton-api.module.ts
  M	packages/crouton-api/src/lib/crud/crud-controller.factory.ts
  A	packages/crouton-api/src/lib/crud/data-access/write.repository.child-scope.spec.ts
  M	packages/crouton-api/src/lib/crud/data-access/write.repository.ts
  M	packages/crouton-api/src/lib/crud/dev/dev-resources.controller.ts
  A	packages/crouton-api/src/lib/crud/operations/child-write-body.ts
  M	packages/crouton-api/src/lib/crud/operations/operation-context.ts
  M	packages/crouton-api/src/lib/crud/operations/register-create.ts
  M	packages/crouton-api/src/lib/crud/operations/register-update.ts
  M	packages/crouton-api/src/lib/crud/operations/register-write-operation.ts
  A	packages/crouton-api/src/lib/crud/security/crouton-security.guard.spec.ts
  M	packages/crouton-api/src/lib/crud/security/crouton-security.guard.ts
  M	packages/crouton-api/src/lib/crud/security/index.ts
  M	packages/crouton-api/src/lib/crud/security/security-guard.registry.ts
  A	packages/crouton-api/src/lib/crud/writable-fields.spec.ts
  A	packages/crouton-api/src/lib/crud/writable-fields.ts
  M	packages/crouton-api/src/lib/crud/zod-validation.pipe.spec.ts
  M	packages/crouton-core/agent-docs/2.resources/layout.md
  M	packages/crouton-core/agent-docs/2.resources/security.md
  A	packages/crouton-core/src/lib/request/page-size.spec.ts
  M	packages/crouton-core/src/lib/request/request.model.ts
  M	plans/plan-crouton-framework-security.md

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.9 (2026-11-30)

### 🚀 Features

- framework security hardening — phase 5 (templates) ([#715](https://github.com/GhentCDH/crouton/pull/715))
- ⚠️  **auth:** framework security hardening — phase 2 ([#712](https://github.com/GhentCDH/crouton/pull/712))
- ⚠️  **crouton-api:** framework security hardening — phase 1 ([#710](https://github.com/GhentCDH/crouton/pull/710))

### 🩹 Fixes

- framework security hardening — phase 4 (CLI injection) ([#714](https://github.com/GhentCDH/crouton/pull/714))
- ⚠️  framework security hardening — phase 3 (browser/XSS) ([#713](https://github.com/GhentCDH/crouton/pull/713))
- ⚠️  **crouton-api:** restrict client filter/sort to declared columns ([#717](https://github.com/GhentCDH/crouton/pull/717))

### ⚠️  Breaking Changes

- **crouton-api:** restrict client filter/sort to declared columns  ([#717](https://github.com/GhentCDH/crouton/pull/717))
- framework security hardening — phase 3 (browser/XSS)  ([#713](https://github.com/GhentCDH/crouton/pull/713))
  custom toolbar actions passing HTML labels must use
  `label` text + `class` instead.
  * fix(crouton-vue): neutralise formulas in CSV export
  Cells starting with =, +, -, @, tab or CR are prefixed with ' so spreadsheets
  don't evaluate them (CWE-1236). Plain numbers are left unchanged.
  * docs(plans): security plan — phase 3 status and what shipped
  * docs(plans): security plan — link phase 3 PR #713
  * docs(plans): security plan — phases 1–2 merged, 3–6 in review
  * test(e2e): markdown toolbar renders bold/italic buttons as text
  Covers the v-html → text change: B and I buttons are visible with their
  styling classes, no raw <strong> markup leaks into the toolbar, and clicking
  B still toggles the bold mark."
  M	docs/.vuepress/public/schema/resource.schema.json
  M	docs/.vuepress/public/schema/v1/resource.schema.json
  M	examples/book-collection/e2e/tests/authors/controls/markdown.spec.ts
  M	packages/crouton-core/src/lib/resource/TableAction.schema.ts
  M	packages/crouton-core/src/lib/resource/resource.schema.json
  M	packages/crouton-core/src/lib/resource/resource.schema.v1.json
  M	packages/crouton-core/src/lib/utils/index.ts
  A	packages/crouton-core/src/lib/utils/safe-url.spec.ts
  A	packages/crouton-core/src/lib/utils/safe-url.ts
  M	packages/crouton-forms-vue/src/forms/renderers/controls/readonly/displayValue/LinkValue.vue
  M	packages/crouton-ui-vue/src/collapse/CollapseRow.vue
  M	packages/crouton-ui-vue/src/form/text/Markdown.vue
  M	packages/crouton-ui-vue/src/form/text/MarkdownComponent.properties.ts
  M	packages/crouton-vue/src/csv/csv.spec.ts
  M	packages/crouton-vue/src/csv/csv.ts
  M	packages/crouton-vue/src/resource/resource.actions.ts
  M	plans/plan-crouton-framework-security.md
- **auth:** framework security hardening — phase 2  ([#712](https://github.com/GhentCDH/crouton/pull/712))
  providers that omit email_verified (typically Microsoft
  Entra) no longer get byEmail roles; use rolesClaim instead.
  * fix(auth): pin keycloak tokens to the client and allow-list algorithms
  The keycloak preset validated no audience, so a token minted for any client
  in the realm was accepted. Tokens must now be issued to the configured client
  (azp, or aud containing the client id). jwtVerify also gets an explicit
  asymmetric algorithm allow-list.
  * fix(auth-nest): surface verifier failures instead of swallowing them
  The auth middleware caught every error and continued with req.user unset,
  hiding JWKS outages. Invalid tokens (expired, bad signature, wrong client)
  still continue anonymously and are now logged; verifier failures (JWKS
  unreachable, timeout, unexpected errors) return 503.
  * fix(auth)!: bind server-side OAuth2 logins to the browser with state
  The server login flow sent no OAuth2 state and the frontend adopted any
  #token= from the callback, enabling login CSRF / session fixation. The
  frontend now generates a random state per login (sessionStorage), the
  backend requires it on /login, forwards it as the OAuth2 state, and echoes
  it into the callback fragment; the frontend only stores a token whose state
  it issued. passport-openidconnect gets a stateless store (its default
  needs express-session).
  BREAKING CHANGE: /_app/auth/:provider/login requires ?state= (sent by
  @crouton/auth-vue); update frontend and backend together.
  * docs(auth): document the token model
  * docs(plans): security plan — phase 2 status and what shipped
  * docs(plans): security plan — link phase 2 PR #712"
  M	docs/guide/3.backend/authentication.md
  M	libs/auth-nest/src/lib/auth-middleware.guard.ts
  M	libs/auth-nest/src/lib/auth.controller.ts
  A	libs/auth-nest/src/lib/login-state.ts
  M	libs/auth-nest/src/lib/provider-oauth2.guard.ts
  M	libs/auth-nest/src/lib/strategies/openidconnect.strategy.ts
  M	libs/auth-nest/src/lib/strategy-loader.ts
  M	libs/auth-vue/src/index.ts
  A	libs/auth-vue/src/lib/login-state.spec.ts
  M	libs/auth-vue/src/lib/use-auth.ts
  M	libs/auth/src/lib/claim-mapping.spec.ts
  M	libs/auth/src/lib/claim-mapping.ts
  M	libs/auth/src/lib/presets.ts
  M	libs/auth/src/lib/verifier.spec.ts
  M	libs/auth/src/lib/verifier.ts
  M	packages/crouton-core/agent-docs/3.backend/authentication.md
  M	packages/crouton-vue/src/composables/useCrouton.ts
  M	plans/plan-crouton-framework-security.md
- **crouton-api:** framework security hardening — phase 1  ([#710](https://github.com/GhentCDH/crouton/pull/710))
  apps relying on public-by-default must declare
  `{ "public": true }` per resource or set `security.default` /
  `defaultSecurity` to `{ "public": true }` (logs a startup warning).
  * fix(crouton-api): scope child update by parent foreign key
  updateChild matched only the child id, so PATCH /<parentA>/:id/<child>/:childId
  could modify a child of parentB. Add the parent FK to the where clause, like
  findOneChild/deleteChild (many-to-many children excepted).
  * fix(crouton-api): whitelist child and schema-less write bodies
  Child create/update routes and resources without a Zod schema took the
  raw request body. Bodies are now whitelisted to the declared writable
  columns (computed, creatable/updatable=false and the id on update are
  dropped); child routes additionally never accept the parent FK from the
  client. Non-object bodies are rejected with 400.
  Also asserts that the Zod path strips unknown keys.
  * fix(crouton-core): cap list pageSize at 200
  pageSize had no upper bound and went straight to Prisma take/skip, so
  ?pageSize=1000000000 was an easy DoS. RequestSchema now rejects values above
  MAX_PAGE_SIZE (400). crouton-vue loadAll pages at the cap.
  * fix(crouton-api): resolve security guards without ModuleRef
  Injecting ModuleRef into CroutonSecurityGuard failed at boot in the
  example app (UnknownDependenciesException). The SecurityGuardRegistry
  is now provided via useFactory that injects the guard classes, so it
  holds the container-built instances and the guard needs no ModuleRef.
  * fix(crouton-core): raise MAX_PAGE_SIZE to 10000
  200 was too tight for existing clients. loadAll keeps its 500-row pages.
  * docs(plans): security plan — phase 1 status and what shipped"
  M	docs/guide/2.resources/layout.md
  M	docs/guide/2.resources/security.md
  M	examples/book-collection/apps/backend/src/app/auth-providers/dev/auth-provider.json
  M	packages/crouton-api/src/lib/crouton-api.module.ts
  M	packages/crouton-api/src/lib/crud/crud-controller.factory.ts
  A	packages/crouton-api/src/lib/crud/data-access/write.repository.child-scope.spec.ts
  M	packages/crouton-api/src/lib/crud/data-access/write.repository.ts
  M	packages/crouton-api/src/lib/crud/dev/dev-resources.controller.ts
  A	packages/crouton-api/src/lib/crud/operations/child-write-body.ts
  M	packages/crouton-api/src/lib/crud/operations/operation-context.ts
  M	packages/crouton-api/src/lib/crud/operations/register-create.ts
  M	packages/crouton-api/src/lib/crud/operations/register-update.ts
  M	packages/crouton-api/src/lib/crud/operations/register-write-operation.ts
  A	packages/crouton-api/src/lib/crud/security/crouton-security.guard.spec.ts
  M	packages/crouton-api/src/lib/crud/security/crouton-security.guard.ts
  M	packages/crouton-api/src/lib/crud/security/index.ts
  M	packages/crouton-api/src/lib/crud/security/security-guard.registry.ts
  A	packages/crouton-api/src/lib/crud/writable-fields.spec.ts
  A	packages/crouton-api/src/lib/crud/writable-fields.ts
  M	packages/crouton-api/src/lib/crud/zod-validation.pipe.spec.ts
  M	packages/crouton-core/agent-docs/2.resources/layout.md
  M	packages/crouton-core/agent-docs/2.resources/security.md
  A	packages/crouton-core/src/lib/request/page-size.spec.ts
  M	packages/crouton-core/src/lib/request/request.model.ts
  M	plans/plan-crouton-framework-security.md

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.8 (2026-11-30)

### 🩹 Fixes

- **crouton-forms-vue:** stop validating hint flashing and shifting layout ([#707](https://github.com/GhentCDH/crouton/pull/707))
- **crouton-vue:** keep CroutonForm props reactive in form logic ([#701](https://github.com/GhentCDH/crouton/pull/701))
- **crouton-vue:** stop form scroll wrappers clipping focus ring ([#704](https://github.com/GhentCDH/crouton/pull/704))
- **crouton-vue:** accept resource input shape in registerJsonResource ([#706](https://github.com/GhentCDH/crouton/pull/706))
- **lint:** ignore tsup temp config files ([#709](https://github.com/GhentCDH/crouton/pull/709))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.7 (2026-11-27)

### 🩹 Fixes

- **crouton-core:** strip moved column keys instead of failing parse ([#699](https://github.com/GhentCDH/crouton/pull/699))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.6 (2026-11-26)

### 🚀 Features

- add support for code-defined resources and fix route handling ([#697](https://github.com/GhentCDH/crouton/pull/697))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.5 (2026-11-25)

### 🩹 Fixes

- **core:** put option values enum on items for an array column ([#695](https://github.com/GhentCDH/crouton/pull/695))
- **create-crouton:** omit FRONTEND_PORT from .env without frontend ([#693](https://github.com/GhentCDH/crouton/pull/693), [#691](https://github.com/GhentCDH/crouton/issues/691))
- **create-crouton:** keep pnpm store on the node_modules volume ([#694](https://github.com/GhentCDH/crouton/pull/694), [#696](https://github.com/GhentCDH/crouton/pull/696))
- **crouton-codegen:** list all projects in root agent files when several share it ([#692](https://github.com/GhentCDH/crouton/pull/692), [#690](https://github.com/GhentCDH/crouton/issues/690))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.4 (2026-11-24)

### 🚀 Features

- **create-crouton:** note when --db-url skips compose.infra.yml ([#687](https://github.com/GhentCDH/crouton/pull/687), [#680](https://github.com/GhentCDH/crouton/issues/680))
- **create-crouton:** emit agent files on scaffold at workspace root ([#688](https://github.com/GhentCDH/crouton/pull/688), [#678](https://github.com/GhentCDH/crouton/issues/678))

### 🩹 Fixes

- **create-crouton:** scope project packages by --prefix project name ([#683](https://github.com/GhentCDH/crouton/pull/683), [#673](https://github.com/GhentCDH/crouton/issues/673))
- **create-crouton:** quiet db pull failure, no stray schema.prisma.bak ([#685](https://github.com/GhentCDH/crouton/pull/685), [#675](https://github.com/GhentCDH/crouton/issues/675), [#676](https://github.com/GhentCDH/crouton/issues/676))
- **create-crouton:** make scaffolded projects pass typecheck ([#669](https://github.com/GhentCDH/crouton/pull/669), [#672](https://github.com/GhentCDH/crouton/issues/672), [#677](https://github.com/GhentCDH/crouton/issues/677))
- **crouton-cli:** ship agent-docs with the CLI, drop stale skill version ([#684](https://github.com/GhentCDH/crouton/pull/684), [#674](https://github.com/GhentCDH/crouton/issues/674), [#679](https://github.com/GhentCDH/crouton/issues/679))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.3 (2026-11-24)

This was a version bump only, there were no code changes.

## 0.2.0-rc.2 (2026-11-23)

### 🚀 Features

- **cli:** excludeTables in data-source.json for update resources ([#650](https://github.com/GhentCDH/crouton/pull/650))
- **create-crouton:** customizable folder layout ([#667](https://github.com/GhentCDH/crouton/pull/667))

### 🩹 Fixes

- **api:** compare calculated-column ids as text on postgres ([#654](https://github.com/GhentCDH/crouton/pull/654), [#660](https://github.com/GhentCDH/crouton/pull/660))
- **create-crouton:** drop dead enumsFile from app.module templates ([#659](https://github.com/GhentCDH/crouton/pull/659), [#661](https://github.com/GhentCDH/crouton/pull/661))
- **create-crouton:** generate Prisma client on dev backend start ([#655](https://github.com/GhentCDH/crouton/pull/655), [#662](https://github.com/GhentCDH/crouton/pull/662))
- **create-crouton:** warn when a localhost db url is used with Docker ([#658](https://github.com/GhentCDH/crouton/pull/658), [#664](https://github.com/GhentCDH/crouton/pull/664))
- **create-crouton:** show full output when update resources fails ([#657](https://github.com/GhentCDH/crouton/pull/657), [#665](https://github.com/GhentCDH/crouton/pull/665))
- **crouton-core:** tolerate legacy `id` and unknown column keys ([#653](https://github.com/GhentCDH/crouton/pull/653), [#652](https://github.com/GhentCDH/crouton/issues/652))
- **prisma:** skip zod generation when the schema has no models ([#656](https://github.com/GhentCDH/crouton/pull/656), [#663](https://github.com/GhentCDH/crouton/pull/663))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.2.0-rc.1 (2026-11-23)

### 🚀 Features

- add color field input type ([#630](https://github.com/GhentCDH/crouton/pull/630))
- **api:** pass action data and request to procedures ([#616](https://github.com/GhentCDH/crouton/pull/616), [#640](https://github.com/GhentCDH/crouton/pull/640))
- **api:** re-export signSession/verifySession/getSessionSecret ([#643](https://github.com/GhentCDH/crouton/pull/643))
- **auth:** keep the provider profile picture in the session ([#619](https://github.com/GhentCDH/crouton/pull/619), [#639](https://github.com/GhentCDH/crouton/pull/639))
- **cli:** add crouton generate for CI-safe prisma generate ([#601](https://github.com/GhentCDH/crouton/pull/601), [#609](https://github.com/GhentCDH/crouton/pull/609))
- **codegen:** allow relation-only renames in normalize-schema.json ([#578](https://github.com/GhentCDH/crouton/pull/578), [#540](https://github.com/GhentCDH/crouton/issues/540))
- **core:** table download option + global rules.tableDownload ([#617](https://github.com/GhentCDH/crouton/pull/617), [#632](https://github.com/GhentCDH/crouton/pull/632))
- **crouton-vue:** mark relation cells with a link icon ([#579](https://github.com/GhentCDH/crouton/pull/579), [#255](https://github.com/GhentCDH/crouton/issues/255))
- **i18n:** translate layout node titles and labels ([#641](https://github.com/GhentCDH/crouton/pull/641))
- **layout:** custom layout nodes via registered components ([#631](https://github.com/GhentCDH/crouton/pull/631))
- **layout:** built-in tabs layout node ([#637](https://github.com/GhentCDH/crouton/pull/637), [#629](https://github.com/GhentCDH/crouton/issues/629))
- **vue:** requireLogin option so public pages can use CroutonPlugin ([#618](https://github.com/GhentCDH/crouton/pull/618), [#628](https://github.com/GhentCDH/crouton/pull/628))
- **vue:** Download CSV button for tables + downloadCsv helper ([#617](https://github.com/GhentCDH/crouton/pull/617), [#635](https://github.com/GhentCDH/crouton/pull/635))

### 🩹 Fixes

- resolve resource route from name in the frontend ([#565](https://github.com/GhentCDH/crouton/pull/565), [#548](https://github.com/GhentCDH/crouton/issues/548))
- show the related record for a manyToOne on its FK column ([#570](https://github.com/GhentCDH/crouton/pull/570), [#549](https://github.com/GhentCDH/crouton/issues/549))
- pass record, readonly and props to layout component items ([#577](https://github.com/GhentCDH/crouton/pull/577), [#545](https://github.com/GhentCDH/crouton/issues/545))
- **api:** run beforeFindAll/afterFindAll on sub-resource lists ([#562](https://github.com/GhentCDH/crouton/pull/562), [#555](https://github.com/GhentCDH/crouton/issues/555))
- **api:** pass request context to embedded custom repositories ([#563](https://github.com/GhentCDH/crouton/pull/563), [#556](https://github.com/GhentCDH/crouton/issues/556))
- **api:** stop warning when a custom resource sets source.datasource ([#572](https://github.com/GhentCDH/crouton/pull/572), [#547](https://github.com/GhentCDH/crouton/issues/547))
- **api:** don't serve resources whose hooks fail to import ([#575](https://github.com/GhentCDH/crouton/pull/575), [#574](https://github.com/GhentCDH/crouton/issues/574))
- **api:** coerce filter values to the field type ([#576](https://github.com/GhentCDH/crouton/pull/576), [#557](https://github.com/GhentCDH/crouton/issues/557))
- **api:** run beforeWrite before delete ([#587](https://github.com/GhentCDH/crouton/pull/587), [#582](https://github.com/GhentCDH/crouton/issues/582))
- **api:** don't allowlist-check filters added by beforeFindAll ([#588](https://github.com/GhentCDH/crouton/pull/588), [#585](https://github.com/GhentCDH/crouton/issues/585))
- **api:** inject dev controller registries by explicit token ([#596](https://github.com/GhentCDH/crouton/pull/596), [#603](https://github.com/GhentCDH/crouton/pull/603))
- **api:** record schema.ts load failures and share one module loader (#595, #600) ([#607](https://github.com/GhentCDH/crouton/pull/607), [#595](https://github.com/GhentCDH/crouton/issues/595), [#600](https://github.com/GhentCDH/crouton/issues/600))
- **build:** typecheck workspace packages against source, not dist ([#566](https://github.com/GhentCDH/crouton/pull/566))
- **cli:** update resources --dry-run writes nothing ([#626](https://github.com/GhentCDH/crouton/pull/626), [#622](https://github.com/GhentCDH/crouton/issues/622))
- **cli:** no project picker without a TTY; cancel exits non-zero ([#624](https://github.com/GhentCDH/crouton/pull/624), [#627](https://github.com/GhentCDH/crouton/pull/627))
- **codegen:** recover from invalid schema in update resources ([#550](https://github.com/GhentCDH/crouton/pull/550), [#541](https://github.com/GhentCDH/crouton/issues/541))
- **codegen:** rename relation fields that collide with scalar columns ([#552](https://github.com/GhentCDH/crouton/pull/552), [#539](https://github.com/GhentCDH/crouton/issues/539))
- **core:** keep per-operation security in resource definitions ([#559](https://github.com/GhentCDH/crouton/pull/559), [#553](https://github.com/GhentCDH/crouton/issues/553))
- **core:** keep relation keys out of create/update schemas ([#589](https://github.com/GhentCDH/crouton/pull/589), [#584](https://github.com/GhentCDH/crouton/issues/584))
- **core:** apply column defaults on create ([#583](https://github.com/GhentCDH/crouton/pull/583), [#586](https://github.com/GhentCDH/crouton/pull/586))
- **core:** treat fieldInput type "text" as legacy alias of string ([#599](https://github.com/GhentCDH/crouton/pull/599), [#606](https://github.com/GhentCDH/crouton/pull/606))
- **core:** limit default free-text search to text columns ([#605](https://github.com/GhentCDH/crouton/pull/605), [#594](https://github.com/GhentCDH/crouton/issues/594))
- **create-crouton:** keep generated Prisma client out of pnpm workspace ([#567](https://github.com/GhentCDH/crouton/pull/567), [#543](https://github.com/GhentCDH/crouton/issues/543))
- **crouton-vue:** make admin header title translatable ([#573](https://github.com/GhentCDH/crouton/pull/573), [#544](https://github.com/GhentCDH/crouton/issues/544))
- **forms-vue:** persist cleared values in API forms; inline selects need no http ([#558](https://github.com/GhentCDH/crouton/pull/558))
- **forms-vue:** resolve autocomplete label for non-id valueKey ([#611](https://github.com/GhentCDH/crouton/pull/611), [#625](https://github.com/GhentCDH/crouton/pull/625))
- **migrate:** handle legacy display object and duplicated relation keys ([#598](https://github.com/GhentCDH/crouton/pull/598), [#608](https://github.com/GhentCDH/crouton/pull/608))
- **prisma:** log the real types path in prisma generate ([#569](https://github.com/GhentCDH/crouton/pull/569))
- **prisma:** import Prisma from the generated client in zod types ([#597](https://github.com/GhentCDH/crouton/pull/597), [#604](https://github.com/GhentCDH/crouton/pull/604))
- **release:** drop publishConfig alpha tag so stable releases get latest ([#532](https://github.com/GhentCDH/crouton/pull/532))
- **ui-vue:** rowClick edit/view opens the record ([#613](https://github.com/GhentCDH/crouton/pull/613), [#633](https://github.com/GhentCDH/crouton/pull/633))
- **vue:** support apps served under a base path ([#593](https://github.com/GhentCDH/crouton/pull/593), [#592](https://github.com/GhentCDH/crouton/issues/592))
- **vue:** useResourcesById resolves once the definition loads ([#615](https://github.com/GhentCDH/crouton/pull/615), [#634](https://github.com/GhentCDH/crouton/pull/634))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.1.0 (2026-11-17)

### 🚀 Features

- create api for the framework ([431de172](https://github.com/GhentCDH/crouton/commit/431de172))
- add crouton-vue ([6a3c3c58](https://github.com/GhentCDH/crouton/commit/6a3c3c58))
- add table actions ([b122dc4e](https://github.com/GhentCDH/crouton/commit/b122dc4e))
- add support for relation deep including ([624d1af0](https://github.com/GhentCDH/crouton/commit/624d1af0))
- cleanup styling ([6de416ab](https://github.com/GhentCDH/crouton/commit/6de416ab))
- update relation buttons ([bebb4862](https://github.com/GhentCDH/crouton/commit/bebb4862))
- cleanup the code ([73c7c656](https://github.com/GhentCDH/crouton/commit/73c7c656))
- overflow button ([de58d2f4](https://github.com/GhentCDH/crouton/commit/de58d2f4))
- update relation loaders ([5de71723](https://github.com/GhentCDH/crouton/commit/5de71723))
- add crouton cli ([51b1ed15](https://github.com/GhentCDH/crouton/commit/51b1ed15))
- support enum ([#3](https://github.com/GhentCDH/crouton/pull/3))
- add crouton forms vue ([#4](https://github.com/GhentCDH/crouton/pull/4))
- support multiple datasources ([#5](https://github.com/GhentCDH/crouton/pull/5))
- crouton sidebar configuration ([#6](https://github.com/GhentCDH/crouton/pull/6))
- crouton sidebar configuration ([b801a907](https://github.com/GhentCDH/crouton/commit/b801a907))
- improve filters ([#7](https://github.com/GhentCDH/crouton/pull/7))
- #34 add date range field for texts ([#8](https://github.com/GhentCDH/crouton/pull/8), [#34](https://github.com/GhentCDH/crouton/issues/34))
- custom renderes and title from config file ([#10](https://github.com/GhentCDH/crouton/pull/10))
- #11 add afterwrite hook ([#12](https://github.com/GhentCDH/crouton/pull/12), [#11](https://github.com/GhentCDH/crouton/issues/11))
- auto save form fields on edit ([#15](https://github.com/GhentCDH/crouton/pull/15))
- support custom rendering ([#20](https://github.com/GhentCDH/crouton/pull/20))
- add custom render support ([#26](https://github.com/GhentCDH/crouton/pull/26))
- add page service to crouton ([#30](https://github.com/GhentCDH/crouton/pull/30))
- add sorting on relations ([#31](https://github.com/GhentCDH/crouton/pull/31))
- add create-crouton and add-crouton    CLI tools ([#36](https://github.com/GhentCDH/crouton/pull/36))
- config.json ([4e71d4c8](https://github.com/GhentCDH/crouton/commit/4e71d4c8))
- default height for app.vue ([e34b27c9](https://github.com/GhentCDH/crouton/commit/e34b27c9))
- add separate PUT /:id and PATCH /:id support for CRUD resources ([#40](https://github.com/GhentCDH/crouton/pull/40))
- relation autocomplete as normal autocomplete ([e9cd67c2](https://github.com/GhentCDH/crouton/commit/e9cd67c2))
- status page ([#45](https://github.com/GhentCDH/crouton/pull/45))
- add fieldView/fieldTable column variants ([#46](https://github.com/GhentCDH/crouton/pull/46))
- update CroutonPlugin for initialization ([#53](https://github.com/GhentCDH/crouton/pull/53))
- add custom format renderer for field-level custom components ([#54](https://github.com/GhentCDH/crouton/pull/54))
- relation table renderer ([#55](https://github.com/GhentCDH/crouton/pull/55))
- support custom components in table cells ([#56](https://github.com/GhentCDH/crouton/pull/56))
- resource json editor component ([#57](https://github.com/GhentCDH/crouton/pull/57))
- relation table ([#59](https://github.com/GhentCDH/crouton/pull/59))
- expose buildviews ([867934b3](https://github.com/GhentCDH/crouton/commit/867934b3))
- table view canvas ([#64](https://github.com/GhentCDH/crouton/pull/64))
- draft & menu visibility endpoints + frontend controls ([#69](https://github.com/GhentCDH/crouton/pull/69))
- support default values ([#71](https://github.com/GhentCDH/crouton/pull/71))
- show enums on status page ([#73](https://github.com/GhentCDH/crouton/pull/73))
- update docs & update ui autosave ([#83](https://github.com/GhentCDH/crouton/pull/83))
- add i18n ([#86](https://github.com/GhentCDH/crouton/pull/86))
- use crouton form instead of autosaveform ([#87](https://github.com/GhentCDH/crouton/pull/87))
- only init crouton on first usage ([#90](https://github.com/GhentCDH/crouton/pull/90))
- security ([#91](https://github.com/GhentCDH/crouton/pull/91))
- security ([#92](https://github.com/GhentCDH/crouton/pull/92))
- add annotations ([5eed61d8](https://github.com/GhentCDH/crouton/commit/5eed61d8))
- add annotations ([be909e0e](https://github.com/GhentCDH/crouton/commit/be909e0e))
- crouton api controller prefix ([#100](https://github.com/GhentCDH/crouton/pull/100))
- crouton core auto kind ([#102](https://github.com/GhentCDH/crouton/pull/102))
- resource.json extension registry ([#101](https://github.com/GhentCDH/crouton/pull/101))
- type safety on resource config ([a6506d77](https://github.com/GhentCDH/crouton/commit/a6506d77))
- type safety on resource config ([5103c75f](https://github.com/GhentCDH/crouton/commit/5103c75f))
- export parseschema from crouton-vue ([9bb8667b](https://github.com/GhentCDH/crouton/commit/9bb8667b))
- external-route operations — proxy a resource op to an external api ([#111](https://github.com/GhentCDH/crouton/pull/111))
- custom adapter ([#110](https://github.com/GhentCDH/crouton/pull/110))
- remove upsert operation ([#113](https://github.com/GhentCDH/crouton/pull/113))
- layout section ([#103](https://github.com/GhentCDH/crouton/pull/103))
- encodeURIComponent on ids ([bcb5e4c9](https://github.com/GhentCDH/crouton/commit/bcb5e4c9))
- expose form message ([#119](https://github.com/GhentCDH/crouton/pull/119))
- beautify buttons ([fd19c2d0](https://github.com/GhentCDH/crouton/commit/fd19c2d0))
- expose datepicker ([8b7e7a2b](https://github.com/GhentCDH/crouton/commit/8b7e7a2b))
- dynamic default value tokens for fieldInput ([#129](https://github.com/GhentCDH/crouton/pull/129))
- defaults contract ([#132](https://github.com/GhentCDH/crouton/pull/132))
- disable browser cache ([#134](https://github.com/GhentCDH/crouton/pull/134))
- support resource in autocomplete ([e08352aa](https://github.com/GhentCDH/crouton/commit/e08352aa))
- add annotation-editor adapter ([7f6cdd8a](https://github.com/GhentCDH/crouton/commit/7f6cdd8a))
- make layout available in the frontend ([#167](https://github.com/GhentCDH/crouton/pull/167))
- unique async validation ([#165](https://github.com/GhentCDH/crouton/pull/165))
- update status view ([#174](https://github.com/GhentCDH/crouton/pull/174))
- make crouton usable by LLM agents ([#184](https://github.com/GhentCDH/crouton/pull/184))
- make crouton development LLM-friendly ([#185](https://github.com/GhentCDH/crouton/pull/185))
- Add e2e tests ([#120](https://github.com/GhentCDH/crouton/pull/120))
- move resourcedefinition to crouton-core ([#194](https://github.com/GhentCDH/crouton/pull/194))
- ⚠️  single items list per layout node, rowActions rename, table node settings ([#202](https://github.com/GhentCDH/crouton/pull/202))
- layout controls visibility — exhaustive layout items, codemod, editor, docs ([#203](https://github.com/GhentCDH/crouton/pull/203))
- table column & node options ([#207](https://github.com/GhentCDH/crouton/pull/207))
- relation config out of fieldInput → column.relation ([#211](https://github.com/GhentCDH/crouton/pull/211))
- container schema defaults ([#216](https://github.com/GhentCDH/crouton/pull/216))
- move i18n translation foundation to frontend ([#294](https://github.com/GhentCDH/crouton/pull/294))
- add in/not_in filter operators and autocomplete exclude option ([#371](https://github.com/GhentCDH/crouton/pull/371))
- dot-path includes, filter allowlist, and sub-resource ?q= search ([#373](https://github.com/GhentCDH/crouton/pull/373))
- disable forms not in sidebar ([#356](https://github.com/GhentCDH/crouton/pull/356), [#387](https://github.com/GhentCDH/crouton/pull/387))
- add yearOnly option to DateRangeControlRenderer ([#458](https://github.com/GhentCDH/crouton/pull/458))
- type appliedOptions in control renderers via ControlOptions<K> ([#462](https://github.com/GhentCDH/crouton/pull/462), [#461](https://github.com/GhentCDH/crouton/issues/461))
- **api:** honor sort and relation override on auto-included findOne … ([#66](https://github.com/GhentCDH/crouton/pull/66))
- **api:** auto-derive includes for manyToOne relations in sub-resources ([#80](https://github.com/GhentCDH/crouton/pull/80))
- **api:** forward search paths and filter allowlist into adapter and custom-repository contexts ([#388](https://github.com/GhentCDH/crouton/pull/388))
- **api:** introduce CrudContext base and shared context module ([#394](https://github.com/GhentCDH/crouton/pull/394))
- **api:** add toRepositoryContext helper and type tests ([#396](https://github.com/GhentCDH/crouton/pull/396))
- **api:** add buildCrudContext factory and thread config/dataSources into hook ctx ([#398](https://github.com/GhentCDH/crouton/pull/398))
- **api,core:** add dynamic ?include= query param for relations ([#270](https://github.com/GhentCDH/crouton/pull/270))
- **api,core,vue:** filter, search and sort on manyToOne relation columns ([#182](https://github.com/GhentCDH/crouton/pull/182))
- **api,core,vue:** on-demand eager loading for custom child relations ([#264](https://github.com/GhentCDH/crouton/pull/264), [#386](https://github.com/GhentCDH/crouton/pull/386))
- **auth:** scaffold auth-providers libs — project structure, types, schema- #389 ([#389](https://github.com/GhentCDH/crouton/pull/389))
- **auth:** implement auth-providers logic — libs, NestJS wiring, Vue OIDC flow ([#390](https://github.com/GhentCDH/crouton/pull/390))
- **auth:** configurable scopes and refresh token support ([#395](https://github.com/GhentCDH/crouton/pull/395))
- ⚠️  **auth:** Google/Microsoft login, login chooser, app logo ([#492](https://github.com/GhentCDH/crouton/pull/492))
- **canvas:** edit field options from visual canvas via right sidebar ([#65](https://github.com/GhentCDH/crouton/pull/65))
- **ci:** publish each package in a separate step with per-package release status ([#454](https://github.com/GhentCDH/crouton/pull/454))
- **cli:** run prisma-case-format after db pull for PascalCase models ([0d0ac8fb](https://github.com/GhentCDH/crouton/commit/0d0ac8fb))
- **cli:** normalize schema naming ([#61](https://github.com/GhentCDH/crouton/pull/61))
- **cli:** default new resources to non-draft; drop redundant relation fieldInput.type ([#72](https://github.com/GhentCDH/crouton/pull/72))
- **cli:** crouton db flow ([#177](https://github.com/GhentCDH/crouton/pull/177))
- **codegen:** include relations by default; hide the reverse side of a relation by default ([#75](https://github.com/GhentCDH/crouton/pull/75))
- **codegen:** render relations as autocomplete (manyToOne) or table (oneToMany) ([#96](https://github.com/GhentCDH/crouton/pull/96))
- **core:** build json_schema from column types when no schema.ts is present ([#115](https://github.com/GhentCDH/crouton/pull/115))
- **core:** support dot-path strings in operations.*.include ([#372](https://github.com/GhentCDH/crouton/pull/372))
- **core:** resource.json Blocks 6 & 7 — relations out of fieldInput, lookup.labels ([#374](https://github.com/GhentCDH/crouton/pull/374))
- **create-crouton:** add --prefix option for Nx subfolder layout ([9c49ef6f](https://github.com/GhentCDH/crouton/commit/9c49ef6f))
- **create-crouton:** scaffold a CI workflow that calls the shared workflow ([#475](https://github.com/GhentCDH/crouton/pull/475))
- **crouton-api:** add parseSchema — compile resource schema without … ([#108](https://github.com/GhentCDH/crouton/pull/108))
- **crouton-api:** add beforeFindAll and afterFindAll resource hooks ([#128](https://github.com/GhentCDH/crouton/pull/128))
- **crouton-api:** add CRUD E2E test suite with Testcontainers ([#173](https://github.com/GhentCDH/crouton/pull/173))
- **crouton-cli:** init db dev ([edbe5e86](https://github.com/GhentCDH/crouton/commit/edbe5e86))
- **crouton-cli:** use right package versions ([8146f3a4](https://github.com/GhentCDH/crouton/commit/8146f3a4))
- **crouton-cli:** add nx migrate support for resource.json schema migrations ([#457](https://github.com/GhentCDH/crouton/pull/457), [#455](https://github.com/GhentCDH/crouton/issues/455))
- ⚠️  **crouton-cli:** verb-noun command grammar with aggregates ([#499](https://github.com/GhentCDH/crouton/pull/499))
- **crouton-cli:** discover projects and pick one with --project or a prompt ([#503](https://github.com/GhentCDH/crouton/pull/503))
- **crouton-cli:** prompt for every create option ([#504](https://github.com/GhentCDH/crouton/pull/504))
- ⚠️  **crouton-cli:** implement crouton migrate codemods ([#505](https://github.com/GhentCDH/crouton/pull/505))
- **crouton-cli:** add crouton create project ([#508](https://github.com/GhentCDH/crouton/pull/508))
- **crouton-codegen:** default isList enum columns to multiSelect ([#272](https://github.com/GhentCDH/crouton/pull/272), [#275](https://github.com/GhentCDH/crouton/pull/275))
- **crouton-core:** configure package for npm publishing ([#43](https://github.com/GhentCDH/crouton/pull/43))
- **crouton-core:** type-safe fieldInput registry with per-type Zod schemas and $schema stamping ([#144](https://github.com/GhentCDH/crouton/pull/144))
- ⚠️  **crouton-core:** restructure resource schema — flatten source, layout, operations, and lookup namespaces ([#208](https://github.com/GhentCDH/crouton/pull/208))
- ⚠️  **crouton-core:** enum column defaults — single source of truth, labelKey/valueKey, warn on unknown ([#214](https://github.com/GhentCDH/crouton/pull/214))
- **crouton-core:** add readonly and sortId to layout item schemas ([#400](https://github.com/GhentCDH/crouton/pull/400))
- **crouton-core:** add getIn, assertDefined, UnknownRecord to utils/guards ([#436](https://github.com/GhentCDH/crouton/pull/436))
- **crouton-core:** allow fieldInput.options.values to restrict a shared enum ([#465](https://github.com/GhentCDH/crouton/pull/465), [#464](https://github.com/GhentCDH/crouton/issues/464))
- ⚠️  **crouton-core:** column presentation lives only in layout items ([#486](https://github.com/GhentCDH/crouton/pull/486))
- ⚠️  **crouton-core:** fix creatable/updatable and field-input type spellings ([#494](https://github.com/GhentCDH/crouton/pull/494))
- **crouton-core,crouton-api:** default emitObject and displayKey for… ([#147](https://github.com/GhentCDH/crouton/pull/147))
- **crouton-core,crouton-api:** fixture-driven tests for parseSchema ([#166](https://github.com/GhentCDH/crouton/pull/166))
- **crouton-core,crouton-forms-vue:** disabled and disabledWhen on ev… ([#232](https://github.com/GhentCDH/crouton/pull/232))
- **crouton-core,docs:** generate field-input option docs from Zod .m… ([#168](https://github.com/GhentCDH/crouton/pull/168))
- **crouton-editor-vue:** live drag-and-drop form canvas ([#58](https://github.com/GhentCDH/crouton/pull/58))
- **crouton-editor-vue:** align to post-PR-B/C resource-json schema ([#212](https://github.com/GhentCDH/crouton/pull/212))
- **crouton-forms-vue:** move CroutonForm logic and add FormDebug component ([#149](https://github.com/GhentCDH/crouton/pull/149))
- **crouton-forms-vue,crouton-vue:** move FormDebug into FormComponent ([#152](https://github.com/GhentCDH/crouton/pull/152))
- **crouton-prisma:** add crouton-prisma generator, replace zod-prism… ([#148](https://github.com/GhentCDH/crouton/pull/148))
- **crouton-ui-vue:** native hover tooltips for Btn ([#526](https://github.com/GhentCDH/crouton/pull/526))
- **crouton-vue:** add tableComponent prop to ResourceTable ([#99](https://github.com/GhentCDH/crouton/pull/99))
- **crouton-vue:** remove idType from FormDefResponse schema ([#114](https://github.com/GhentCDH/crouton/pull/114))
- **crouton-vue:** add global showErrors and debugValue config to CroutonPlugin ([#130](https://github.com/GhentCDH/crouton/pull/130))
- **crouton-vue:** redesign status page with issues-first layout ([#161](https://github.com/GhentCDH/crouton/pull/161))
- **crouton-vue:** add plugin i18n language restriction ([#218](https://github.com/GhentCDH/crouton/pull/218))
- **crouton-vue:** CRUD feedback status line in table toolbar ([#421](https://github.com/GhentCDH/crouton/pull/421))
- **crouton-vue:** action feedback in toolbar + fix i18n strings ([#426](https://github.com/GhentCDH/crouton/pull/426), [#425](https://github.com/GhentCDH/crouton/issues/425))
- **crouton-vue:** support warning severity in action results ([#512](https://github.com/GhentCDH/crouton/pull/512))
- **docs:** add live resource.json validator page ([#150](https://github.com/GhentCDH/crouton/pull/150))
- **e2e:** demo fields + phases 4/7/8 control, layout, i18n specs ([#423](https://github.com/GhentCDH/crouton/pull/423))
- **examples:** add book-collection demo app ([#133](https://github.com/GhentCDH/crouton/pull/133))
- **examples:** seed in-memory SQLite on backend startup ([#135](https://github.com/GhentCDH/crouton/pull/135))
- **forms:** add toggle control type ([#123](https://github.com/GhentCDH/crouton/pull/123))
- **forms-vue:** add date control with daisyUI datepicker ([#77](https://github.com/GhentCDH/crouton/pull/77))
- **i18n:** multilanguage support, UI translation layer, and e2e coverage ([#201](https://github.com/GhentCDH/crouton/pull/201))
- **resource:** version resource.json with auto-migration, JSON schema & draft flag ([#60](https://github.com/GhentCDH/crouton/pull/60))
- **status:** show sub-resources on /status page ([#276](https://github.com/GhentCDH/crouton/pull/276))
- **status:** expandable sub-resource rows with definition and form/view/table preview ([#278](https://github.com/GhentCDH/crouton/pull/278))
- **vue-ui:** move the vue ui to crouton instead of external ([#186](https://github.com/GhentCDH/crouton/pull/186))
- **vue-ui:** move the vue ui to crouton instead of external ([#187](https://github.com/GhentCDH/crouton/pull/187))

### 🩹 Fixes

- 18 fix form validation ([#27](https://github.com/GhentCDH/crouton/pull/27), [#18](https://github.com/GhentCDH/crouton/issues/18))
- 18 fix form validation frontend ([#29](https://github.com/GhentCDH/crouton/pull/29), [#18](https://github.com/GhentCDH/crouton/issues/18))
- build + linking of the style.css ([c8eaf366](https://github.com/GhentCDH/crouton/commit/c8eaf366))
- cjs error ([98409f13](https://github.com/GhentCDH/crouton/commit/98409f13))
- styling error ([65921b0e](https://github.com/GhentCDH/crouton/commit/65921b0e))
- styling ([a36c41d2](https://github.com/GhentCDH/crouton/commit/a36c41d2))
- relation requirements ([15d0cfdd](https://github.com/GhentCDH/crouton/commit/15d0cfdd))
- relation errors ([#34](https://github.com/GhentCDH/crouton/pull/34))
- dropNullableFromRfequired ([ddae67c3](https://github.com/GhentCDH/crouton/commit/ddae67c3))
- add BigInt ([#37](https://github.com/GhentCDH/crouton/pull/37))
- scope create-crouton and add-crouton under @ghentcdh ([d41a9a3f](https://github.com/GhentCDH/crouton/commit/d41a9a3f))
- styling ([ed56c0e1](https://github.com/GhentCDH/crouton/commit/ed56c0e1))
- publish CLI packages from dist directory ([1dad20f6](https://github.com/GhentCDH/crouton/commit/1dad20f6))
- warning on displayvalue ([f8a81624](https://github.com/GhentCDH/crouton/commit/f8a81624))
- building crouton-api ([0f7a0adf](https://github.com/GhentCDH/crouton/commit/0f7a0adf))
- resource table and display ([1a40029c](https://github.com/GhentCDH/crouton/commit/1a40029c))
- patch request ([697ea160](https://github.com/GhentCDH/crouton/commit/697ea160))
- multiple http request on edit ([#49](https://github.com/GhentCDH/crouton/pull/49))
- auto-save PATCH sends only changed fields instead of full form ([#50](https://github.com/GhentCDH/crouton/pull/50))
- resolve broken relation control mapping for sub-resources ([#51](https://github.com/GhentCDH/crouton/pull/51))
- redirect to main route ([#52](https://github.com/GhentCDH/crouton/pull/52))
- order sections by sectionOrder to work findOne ([eed0148f](https://github.com/GhentCDH/crouton/commit/eed0148f))
- resource schemas ([#67](https://github.com/GhentCDH/crouton/pull/67))
- deps ([#68](https://github.com/GhentCDH/crouton/pull/68))
- preserve prisma relation writes in hooks ([#79](https://github.com/GhentCDH/crouton/pull/79))
- hide errors on new form ([#84](https://github.com/GhentCDH/crouton/pull/84))
- hide errors on new form ([#85](https://github.com/GhentCDH/crouton/pull/85))
- release ([d683ad7f](https://github.com/GhentCDH/crouton/commit/d683ad7f))
- circulair dependency ([#93](https://github.com/GhentCDH/crouton/pull/93))
- smaller issues ([#97](https://github.com/GhentCDH/crouton/pull/97))
- inline form ([b5e8f6f2](https://github.com/GhentCDH/crouton/commit/b5e8f6f2))
- exports ([c1b304dc](https://github.com/GhentCDH/crouton/commit/c1b304dc))
- relase ([44dbed88](https://github.com/GhentCDH/crouton/commit/44dbed88))
- tests ([51956d96](https://github.com/GhentCDH/crouton/commit/51956d96))
- external op uri not used in API payload; rename route→uri ([#112](https://github.com/GhentCDH/crouton/pull/112))
- build ([56979af9](https://github.com/GhentCDH/crouton/commit/56979af9))
- valid when no data is avalable ([88742ac7](https://github.com/GhentCDH/crouton/commit/88742ac7))
- Add `prisma-case-format` as a real dependency; resolve bin via `createRequire` to avoid silent ad-hoc npx download failures that left schemas in snake_case ([#127](https://github.com/GhentCDH/crouton/pull/127))
- validation pipe ([adb31eee](https://github.com/GhentCDH/crouton/commit/adb31eee))
- demo app ([1fe06bd7](https://github.com/GhentCDH/crouton/commit/1fe06bd7))
- crouton vue ts errors ([#138](https://github.com/GhentCDH/crouton/pull/138))
- crouton vue ts errors 2 ([#139](https://github.com/GhentCDH/crouton/pull/139))
- click area button ([#143](https://github.com/GhentCDH/crouton/pull/143))
- no close on invalid form ([#155](https://github.com/GhentCDH/crouton/pull/155))
- docs resourcejson validator ([a1a0ac9b](https://github.com/GhentCDH/crouton/commit/a1a0ac9b))
- build ([da4c6d0c](https://github.com/GhentCDH/crouton/commit/da4c6d0c))
- publish crouton prisma ([60e00530](https://github.com/GhentCDH/crouton/commit/60e00530))
- publish crouton prisma ([babb906c](https://github.com/GhentCDH/crouton/commit/babb906c))
- optional ([cfad8a92](https://github.com/GhentCDH/crouton/commit/cfad8a92))
- add repository url to package.json ([0be2d86e](https://github.com/GhentCDH/crouton/commit/0be2d86e))
- hiddenInForm columns must not appear in form JSON schema ([#158](https://github.com/GhentCDH/crouton/pull/158))
- create form ([a4421742](https://github.com/GhentCDH/crouton/commit/a4421742))
- form-def.schema ([1255ce60](https://github.com/GhentCDH/crouton/commit/1255ce60))
- table actions ([#175](https://github.com/GhentCDH/crouton/pull/175))
- search on relations ([#189](https://github.com/GhentCDH/crouton/pull/189))
- styles ([a9891bba](https://github.com/GhentCDH/crouton/commit/a9891bba))
- migration guide ([b9438597](https://github.com/GhentCDH/crouton/commit/b9438597))
- publish crouton-cli ([0e8ef728](https://github.com/GhentCDH/crouton/commit/0e8ef728))
- formcomponent files ([e1ed88f2](https://github.com/GhentCDH/crouton/commit/e1ed88f2))
- relation columns visible in auto-generated table/view schema ([#235](https://github.com/GhentCDH/crouton/pull/235))
- preserve autocompleteResource and repair createChild foreignKey injection ([#239](https://github.com/GhentCDH/crouton/pull/239))
- lower vee-validate peer dep floor to >=5.0.0-beta.0 ([#237](https://github.com/GhentCDH/crouton/pull/237))
- 244 empty string null ([#257](https://github.com/GhentCDH/crouton/pull/257), [#244](https://github.com/GhentCDH/crouton/issues/244))
- command references that does not exist ([#259](https://github.com/GhentCDH/crouton/pull/259))
- 243 column position ([#258](https://github.com/GhentCDH/crouton/pull/258), [#244](https://github.com/GhentCDH/crouton/issues/244), [#243](https://github.com/GhentCDH/crouton/issues/243))
- #240 sourcetable and sourcedatabase ([#261](https://github.com/GhentCDH/crouton/pull/261), [#240](https://github.com/GhentCDH/crouton/issues/240))
- confirm before deleting relation record from chip ([#266](https://github.com/GhentCDH/crouton/pull/266))
- restore publish metadata dropped by the knip PR ([#366](https://github.com/GhentCDH/crouton/pull/366), [#367](https://github.com/GhentCDH/crouton/pull/367))
- tests ([987be53a](https://github.com/GhentCDH/crouton/commit/987be53a))
- tests ([0acc2ed9](https://github.com/GhentCDH/crouton/commit/0acc2ed9))
- layout.form/view with only container renders empty form ([#459](https://github.com/GhentCDH/crouton/pull/459))
- keep edit modal open on nested Escape and flush autosave on close ([#466](https://github.com/GhentCDH/crouton/pull/466))
- keep unsaved edits when relation change refreshes record ([#467](https://github.com/GhentCDH/crouton/pull/467))
- **api:** serialize Prisma Decimal fields as numbers in JSON responses ([#121](https://github.com/GhentCDH/crouton/pull/121))
- **api:** propagate display field from child resource.json in buildSubResources ([#122](https://github.com/GhentCDH/crouton/pull/122))
- **api:** coerce inbound number/string to Prisma.Decimal in ZodValida… ([#124](https://github.com/GhentCDH/crouton/pull/124))
- **api:** handle manyToMany relations and fix foreignKey casing in sub-resource builder ([#180](https://github.com/GhentCDH/crouton/pull/180))
- **api:** correct hook context on custom resources ([#359](https://github.com/GhentCDH/crouton/pull/359))
- **api:** use case-insensitive mode for ?q= text search ([#375](https://github.com/GhentCDH/crouton/pull/375))
- **auth:** map resource_access client roles and use rolesClaim in frontend ([#420](https://github.com/GhentCDH/crouton/pull/420))
- **auth:** JWKS local token verification with audience validation ([#433](https://github.com/GhentCDH/crouton/pull/433))
- **auth-nest:** type profile and done in MicrosoftStrategy validate ([#431](https://github.com/GhentCDH/crouton/pull/431))
- **auth-vue:** persist OIDC session in localStorage for refresh token support ([#432](https://github.com/GhentCDH/crouton/pull/432))
- **autocomplete:** resolve stored id back to its label on edit ([#82](https://github.com/GhentCDH/crouton/pull/82))
- **book-collection-e2e:** eliminate no-non-null-assertion lint warnings ([#470](https://github.com/GhentCDH/crouton/pull/470))
- **ci:** publish the fixed release group in one command, with the alpha dist-tag ([#478](https://github.com/GhentCDH/crouton/pull/478))
- **cli:** add generated workspace deps to frontend and backend apps ([#41](https://github.com/GhentCDH/crouton/pull/41))
- **cli:** resolve project scope from root only, not workspace parent ([#126](https://github.com/GhentCDH/crouton/pull/126))
- **codegen:** replace prisma db pull with contract infer for Prisma 7 ([788afe62](https://github.com/GhentCDH/crouton/commit/788afe62))
- **codegen:** load .env in crouton, remove dotenv import from config template ([b635eab0](https://github.com/GhentCDH/crouton/commit/b635eab0))
- **codegen:** resolve local prisma binary to avoid npx version mismatch ([00625d14](https://github.com/GhentCDH/crouton/commit/00625d14))
- **codegen:** load .env from schema dir so --prefix datasources are found ([#160](https://github.com/GhentCDH/crouton/pull/160))
- **codegen:** fix ESM barrel files after zod-prisma-types generation ([#159](https://github.com/GhentCDH/crouton/pull/159))
- **core:** map Prisma Decimal, BigInt, and Buffer to correct JSON schema types ([#76](https://github.com/GhentCDH/crouton/pull/76))
- **core:** detect Decimal instanceof when custom message is present ([#125](https://github.com/GhentCDH/crouton/pull/125))
- **core:** keep a non-empty table for relation-only columns ([#358](https://github.com/GhentCDH/crouton/pull/358))
- **core:** nest sub-resource resourceUri under parent route ([#483](https://github.com/GhentCDH/crouton/pull/483), [#482](https://github.com/GhentCDH/crouton/issues/482))
- **create-crouton:** remove crouton-core dep, add database URL prompt ([fab1ea86](https://github.com/GhentCDH/crouton/commit/fab1ea86))
- **create-crouton:** use getRuntimeConfig for API_URL in frontend template ([e1fd0d94](https://github.com/GhentCDH/crouton/commit/e1fd0d94))
- **create-crouton:** fixes ([#183](https://github.com/GhentCDH/crouton/pull/183))
- **create-crouton:** read dev ports from .env and route API via /api proxy ([#490](https://github.com/GhentCDH/crouton/pull/490))
- **crouton-api:** fix cjs output ([b21d6924](https://github.com/GhentCDH/crouton/commit/b21d6924))
- **crouton-api:** create-crouton ([#39](https://github.com/GhentCDH/crouton/pull/39))
- **crouton-api:** fix display mode ([8c783759](https://github.com/GhentCDH/crouton/commit/8c783759))
- **crouton-api:** exclude manyToOne relations from _count in findAll ([31d0c328](https://github.com/GhentCDH/crouton/commit/31d0c328))
- **crouton-api:** include manyToOne relations and config.include ([#42](https://github.com/GhentCDH/crouton/pull/42))
- **crouton-api:** use config.id ?? config.route for payload id field ([#107](https://github.com/GhentCDH/crouton/pull/107))
- **crouton-api:** derive childModel from linked resource.json model f… ([#142](https://github.com/GhentCDH/crouton/pull/142))
- **crouton-api:** use resolveTableActions for tableActions in buildViewsPayload ([#169](https://github.com/GhentCDH/crouton/pull/169))
- **crouton-api:** use __filename check for IS_ESM instead of import.meta ([#171](https://github.com/GhentCDH/crouton/pull/171))
- **crouton-api:** move _count into include instead of top-level findM… ([#170](https://github.com/GhentCDH/crouton/pull/170))
- **crouton-api:** read source.model for foreignKey derivation in buil… ([#215](https://github.com/GhentCDH/crouton/pull/215))
- **crouton-api:** propagate computed-column calculatedColumns to sub-resource ([#228](https://github.com/GhentCDH/crouton/pull/228))
- **crouton-api:** detect SQL dialect for computed column placeholders — fixes SQLite ([#256](https://github.com/GhentCDH/crouton/pull/256), [#245](https://github.com/GhentCDH/crouton/issues/245))
- **crouton-api:** exclude computed columns from search paths ([#265](https://github.com/GhentCDH/crouton/pull/265))
- **crouton-api:** replace non-null assertions with guard checks ([#442](https://github.com/GhentCDH/crouton/pull/442))
- **crouton-api:** eliminate no-non-null-assertion lint warnings ([#471](https://github.com/GhentCDH/crouton/pull/471))
- **crouton-api,crouton-core:** propagate display field through sub-resource schemas ([#117](https://github.com/GhentCDH/crouton/pull/117))
- **crouton-api,crouton-forms-vue:** ESM loader for .ts files and nullable date rendering ([#151](https://github.com/GhentCDH/crouton/pull/151))
- **crouton-cli:** type command opts and fix non-null assertions ([#439](https://github.com/GhentCDH/crouton/pull/439))
- **crouton-codegen:** remove non-null assertions and unsafe-access warnings in tests ([#441](https://github.com/GhentCDH/crouton/pull/441))
- **crouton-codegen:** discover nested sub-resources for migrate/validate ([#516](https://github.com/GhentCDH/crouton/pull/516))
- **crouton-core:** flatten resource extensions to top level ([#105](https://github.com/GhentCDH/crouton/pull/105))
- **crouton-core:** return empty table view for columnless resources ([#106](https://github.com/GhentCDH/crouton/pull/106))
- **crouton-core:** render number/integer columns with correct control… ([#141](https://github.com/GhentCDH/crouton/pull/141))
- **crouton-core:** use date/dateTime control format for date columns ([#145](https://github.com/GhentCDH/crouton/pull/145))
- **crouton-core:** normalize JSON Schema fragment shorthands in colum… ([#157](https://github.com/GhentCDH/crouton/pull/157))
- **crouton-core:** honour sortable/defaultSort inside table wrapper layouts ([#199](https://github.com/GhentCDH/crouton/pull/199))
- **crouton-core:** add migrate errors for all removed root keys ([#213](https://github.com/GhentCDH/crouton/pull/213))
- **crouton-core:** layout.view/form container-only node no longer hides all columns ([#242](https://github.com/GhentCDH/crouton/pull/242), [#254](https://github.com/GhentCDH/crouton/pull/254))
- **crouton-core:** remove payload-builder wrappers by fixing relationType assignability ([#295](https://github.com/GhentCDH/crouton/pull/295))
- **crouton-core:** clear named-as-default and unused var lint warnings ([#438](https://github.com/GhentCDH/crouton/pull/438))
- **crouton-core:** eliminate all no-non-null-assertion and no-unused-vars lint warnings ([#473](https://github.com/GhentCDH/crouton/pull/473))
- ⚠️  **crouton-core:** open custom pages via per-context display modes ([#495](https://github.com/GhentCDH/crouton/pull/495))
- **crouton-core:** allow relation paths in operations.findAll.filter ([#514](https://github.com/GhentCDH/crouton/pull/514))
- **crouton-core,crouton-api:** exclude computed columns from buildLayouts to prevent duplication in table ([#247](https://github.com/GhentCDH/crouton/pull/247), [#251](https://github.com/GhentCDH/crouton/pull/251))
- **crouton-core,crouton-api:** default computed column type to 'string' instead of 'number' ([#248](https://github.com/GhentCDH/crouton/pull/248), [#253](https://github.com/GhentCDH/crouton/pull/253))
- **crouton-core,crouton-vue:** render relation displayKey in table cells ([#497](https://github.com/GhentCDH/crouton/pull/497))
- **crouton-forms-vue:** match nullable scalar types in schemaTypeIs ([#153](https://github.com/GhentCDH/crouton/pull/153))
- **crouton-forms-vue:** match integer renderer for nullable anyOf integer schema ([#154](https://github.com/GhentCDH/crouton/pull/154))
- **crouton-forms-vue:** revalidate form after autocomplete selection ([3ade7832](https://github.com/GhentCDH/crouton/commit/3ade7832))
- **crouton-forms-vue:** guard parseDate with ISO_DATE_RE to prevent year strings like '1990' rendering as dates ([#249](https://github.com/GhentCDH/crouton/pull/249), [#250](https://github.com/GhentCDH/crouton/pull/250))
- **crouton-forms-vue:** type useFetchOption and spec — eliminate any usage ([#444](https://github.com/GhentCDH/crouton/pull/444))
- **crouton-forms-vue:** type useReadonlyBinding composable — eliminate any usage ([#445](https://github.com/GhentCDH/crouton/pull/445))
- **crouton-forms-vue:** type form composables — eliminate any usage ([#449](https://github.com/GhentCDH/crouton/pull/449))
- **crouton-forms-vue:** type control renderer components — eliminate any usage ([#450](https://github.com/GhentCDH/crouton/pull/450))
- **crouton-ui-vue:** remove all explicit-any and non-null-assertion warnings ([#440](https://github.com/GhentCDH/crouton/pull/440))
- **crouton-ui-vue:** render select option labels as text, not HTML ([#515](https://github.com/GhentCDH/crouton/pull/515))
- **crouton-ui-vue:** make SubMenu a popover with honest semantics ([#520](https://github.com/GhentCDH/crouton/pull/520))
- **crouton-vue:** react to query param changes in page display mode ([1df4b00d](https://github.com/GhentCDH/crouton/commit/1df4b00d))
- **crouton-vue:** declare vee-validate as a dependency ([b53f3317](https://github.com/GhentCDH/crouton/commit/b53f3317))
- **crouton-vue:** default showErrors to false ([b7d4332e](https://github.com/GhentCDH/crouton/commit/b7d4332e))
- **crouton-vue:** export DatePicker from crouton-forms-vue re-export ([c31a8d95](https://github.com/GhentCDH/crouton/commit/c31a8d95))
- **crouton-vue:** add missing externals to rolldown config ([8fee992c](https://github.com/GhentCDH/crouton/commit/8fee992c))
- **crouton-vue:** bundle internal workspace packages instead of marking as external ([f9dc5735](https://github.com/GhentCDH/crouton/commit/f9dc5735))
- **crouton-vue:** inline crouton-ui-vue types in published dist ([#209](https://github.com/GhentCDH/crouton/pull/209))
- **crouton-vue:** add custom onView in relationInline ([#361](https://github.com/GhentCDH/crouton/pull/361))
- **crouton-vue:** type composables and utils — eliminate any usage ([#448](https://github.com/GhentCDH/crouton/pull/448))
- **crouton-vue:** type resource.actions.ts — eliminate any usage ([#443](https://github.com/GhentCDH/crouton/pull/443))
- **crouton-vue:** eliminate any usage in layout, forms, dev-tools, status ([#451](https://github.com/GhentCDH/crouton/pull/451))
- **crouton-vue:** type relation components — eliminate any usage ([#447](https://github.com/GhentCDH/crouton/pull/447))
- **crouton-vue:** type resource API layer — eliminate any in api/resource/modal/uri files ([#446](https://github.com/GhentCDH/crouton/pull/446))
- **crouton-vue:** ship complete type declarations for bundled private packages ([#469](https://github.com/GhentCDH/crouton/pull/469))
- **crouton-vue:** eliminate no-explicit-any and no-unsafe-* lint warnings ([#472](https://github.com/GhentCDH/crouton/pull/472))
- **crouton-vue:** translate sub-resource labels via parent-scoped bundle keys ([#496](https://github.com/GhentCDH/crouton/pull/496))
- **e2e:** extract typed disableAnimations helper, remove page:any in visual-regression specs ([#434](https://github.com/GhentCDH/crouton/pull/434))
- **editor-vue,backend:** remove explicit any warnings ([#435](https://github.com/GhentCDH/crouton/pull/435))
- **enum-registry:** resolve enumsFile relative to configDir and propa… ([#172](https://github.com/GhentCDH/crouton/pull/172))
- **eslint:** configure no-unused-vars to ignore _-prefixed vars and rest siblings ([#437](https://github.com/GhentCDH/crouton/pull/437))
- **nx:** add build targetDefault dependsOn ^build for correct task ordering ([99904970](https://github.com/GhentCDH/crouton/commit/99904970))
- **table:** clear button and undefined filter values in toolbar search ([#131](https://github.com/GhentCDH/crouton/pull/131))
- **table:** fix search and filter inputs never firing due to inheritAttrs:false ([93c3c6e5](https://github.com/GhentCDH/crouton/commit/93c3c6e5))
- **ui:** give icon-only buttons an accessible name ([#521](https://github.com/GhentCDH/crouton/pull/521))
- **vue:** unwrap isDev ComputedRef in templates ([#74](https://github.com/GhentCDH/crouton/pull/74))
- **vue:** show customComponent in readonly modal and fix schema 404s ([#363](https://github.com/GhentCDH/crouton/pull/363))
- **vue:** forward custom onView handler in RelationInline to RelationButton ([#369](https://github.com/GhentCDH/crouton/pull/369))

### 🔥 Performance

- **crouton-core:** memoize resource schema and dedupe search-field lifting ([#493](https://github.com/GhentCDH/crouton/pull/493))

### ⚠️  Breaking Changes

- **crouton-cli:** implement crouton migrate codemods  ([#505](https://github.com/GhentCDH/crouton/pull/505))
  crouton migrate no longer prints the migration guide.
- **crouton-core:** fix creatable/updatable and field-input type spellings  ([#494](https://github.com/GhentCDH/crouton/pull/494))
- **crouton-cli:** verb-noun command grammar with aggregates  ([#499](https://github.com/GhentCDH/crouton/pull/499))
  removed `crouton create-resource` (→ `create resource`),
  `crouton create-datasource` (→ `create datasource`), `crouton translations init`
  (→ `init translations`), `crouton translations update` (→ `update translations`),
  `crouton validate <paths>` (→ `validate resources <paths>`) and the
  `-p/--prefix` flag (→ `-p/--project`)."
  M	README.md
  M	docs/guide/1.getting-started/index.md
  M	docs/guide/1.getting-started/manual-setup.md
  M	docs/guide/2.resources/custom-resource.md
  M	docs/guide/3.backend/data-sources.md
  M	docs/guide/4.frontend/translations.md
  M	docs/guide/5.tooling/cli.md
  M	docs/guide/6.recipes/add-enum-select.md
  M	docs/guide/6.recipes/add-resource.md
  M	docs/guide/6.recipes/common-mistakes.md
  M	docs/guide/6.recipes/config-only-resource.md
  M	docs/guide/6.recipes/custom-field-input.md
  M	docs/guide/README.md
  M	docs/guide/reference/packages.md
  M	packages/create-crouton/src/runner.ts
  D	packages/crouton-cli/src/commands/create-datasource.ts
  D	packages/crouton-cli/src/commands/create-resource.ts
  A	packages/crouton-cli/src/commands/create.ts
  A	packages/crouton-cli/src/commands/init.ts
  M	packages/crouton-cli/src/commands/migrate.command.ts
  A	packages/crouton-cli/src/commands/shared.ts
  D	packages/crouton-cli/src/commands/translations-update.command.ts
  D	packages/crouton-cli/src/commands/translations.ts
  M	packages/crouton-cli/src/commands/update.ts
  M	packages/crouton-cli/src/commands/validate.command.ts
  M	packages/crouton-cli/src/create-datasource/runner.ts
  M	packages/crouton-cli/src/create-resource/runner.ts
  M	packages/crouton-cli/src/index.ts
  M	packages/crouton-cli/src/scaffold/scaffold-files.ts
  M	packages/crouton-cli/src/translations/runner.ts
  M	packages/crouton-codegen/src/config.ts
  M	packages/crouton-codegen/src/datasource-scaffold.ts
  M	packages/crouton-core/agent-docs/1.getting-started/index.md
  M	packages/crouton-core/agent-docs/1.getting-started/manual-setup.md
  M	packages/crouton-core/agent-docs/2.resources/custom-resource.md
  M	packages/crouton-core/agent-docs/3.backend/data-sources.md
  M	packages/crouton-core/agent-docs/4.frontend/translations.md
  M	packages/crouton-core/agent-docs/5.tooling/cli.md
  M	packages/crouton-core/agent-docs/6.recipes/add-enum-select.md
  M	packages/crouton-core/agent-docs/6.recipes/add-resource.md
  M	packages/crouton-core/agent-docs/6.recipes/common-mistakes.md
  M	packages/crouton-core/agent-docs/6.recipes/config-only-resource.md
  M	packages/crouton-core/agent-docs/6.recipes/custom-field-input.md
  M	packages/crouton-core/agent-docs/reference/packages.md
- **crouton-core:** open custom pages via per-context display modes  ([#495](https://github.com/GhentCDH/crouton/pull/495))
  `/definition` and `/schemas` (resource and sub-resource)
  now emit `display.form.mode` / `display.view.mode` instead of `display.mode`."
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.author.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.author.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.category.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.category.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.loan.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.loan.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.user.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.user.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-flags.item.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-flags.item.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-types.product.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-types.product.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/enum-column.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/enum-column.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/include.article.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/include.article.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-custom.page.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-custom.page.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-prisma.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-prisma.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-many.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-many.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-one.loan.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-one.loan.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-custom-in-prisma.groups.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-custom-in-prisma.groups.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-prisma-in-prisma.group.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-prisma-in-prisma.group.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/sub-resource-schemas.spec.ts
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.author.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.author.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.category.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.category.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.loan.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.loan.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.user.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.user.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-flags.item.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-flags.item.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-types.product.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-types.product.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/enum-column.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/enum-column.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/include.article.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/include.article.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-custom.page.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-custom.page.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-prisma.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-prisma.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-many.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-many.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-one.loan.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-one.loan.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-custom-in-prisma.groups.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-custom-in-prisma.groups.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-prisma-in-prisma.group.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-prisma-in-prisma.group.schemas.json
  M	packages/crouton-core/src/lib/compile/payload-builders.spec.ts
  M	packages/crouton-core/src/lib/compile/payload-builders.ts
  M	packages/crouton-core/src/lib/schema/response/resource-definition.schema.ts
  M	packages/crouton-core/src/lib/schema/response/view.schema.ts
  M	packages/crouton-core/test-fixtures/resources/sub-custom-in-prisma/groups/expense/resource.json
  M	packages/crouton-prisma/src/generator.ts
  A	packages/crouton-vue/src/resource/resource.actions.spec.ts
  M	packages/crouton-vue/src/resource/resource.actions.ts
- **auth:** Google/Microsoft login, login chooser, app logo  ([#492](https://github.com/GhentCDH/crouton/pull/492))
  roles.allowedDomains is now enforced. Providers with
  <PROVIDER>_CLIENT_SECRET + _CALLBACK_URL now log in server-side and
  require CROUTON_AUTH_SECRET at startup.
  * fix(auth-nest): guard OAuth callback verifier lookup against non-function values
  Addresses CodeQL js/unvalidated-dynamic-method-call on the provider id taken from the callback URL."
  M	CHANGELOG.md
  M	docs/.vuepress/public/schema/auth-provider.schema.json
  M	docs/.vuepress/public/schema/crouton.schema.json
  M	docs/.vuepress/public/schema/v1/crouton.schema.json
  M	docs/guide/3.backend/authentication.md
  M	libs/auth-nest/src/lib/auth-middleware.guard.ts
  M	libs/auth-nest/src/lib/auth.controller.ts
  M	libs/auth-nest/src/lib/provider-oauth2.guard.ts
  M	libs/auth-nest/src/lib/strategies/bearer.strategy.ts
  M	libs/auth-nest/src/lib/strategies/google.strategy.ts
  M	libs/auth-nest/src/lib/strategies/microsoft.strategy.ts
  M	libs/auth-nest/src/lib/strategies/openidconnect.strategy.ts
  A	libs/auth-nest/src/lib/strategies/session.strategy.ts
  M	libs/auth-nest/src/lib/strategy-loader.ts
  M	libs/auth-vue/src/index.ts
  M	libs/auth-vue/src/lib/setup-auth.ts
  M	libs/auth-vue/src/lib/use-auth.ts
  M	libs/auth/src/index.ts
  M	libs/auth/src/lib/claim-mapping.spec.ts
  M	libs/auth/src/lib/claim-mapping.ts
  M	libs/auth/src/lib/loader.ts
  A	libs/auth/src/lib/presets.spec.ts
  M	libs/auth/src/lib/presets.ts
  M	libs/auth/src/lib/public-config.spec.ts
  M	libs/auth/src/lib/public-config.ts
  M	libs/auth/src/lib/schema.ts
  A	libs/auth/src/lib/session.spec.ts
  A	libs/auth/src/lib/session.ts
  M	libs/auth/src/lib/types.ts
  M	libs/auth/src/lib/verifier.spec.ts
  M	libs/auth/src/lib/verifier.ts
  M	libs/auth/src/server.ts
  M	packages/crouton-api/src/lib/crouton-api.module.ts
  M	packages/crouton-api/src/lib/crud/app-layout/app-layout.builder.ts
  M	packages/crouton-api/src/lib/crud/app-layout/app-layout.controller.ts
  M	packages/crouton-auth/src/lib/auth-provider.schema.json
  M	packages/crouton-core/agent-docs/3.backend/authentication.md
  M	packages/crouton-core/src/lib/config/CroutonConfig.schema.ts
  M	packages/crouton-core/src/lib/config/crouton.schema.json
  M	packages/crouton-ui-vue/src/shell/shell.component.vue
  A	packages/crouton-vue/src/auth/LoginView.vue
  M	packages/crouton-vue/src/composables/useCrouton.ts
  M	packages/crouton-vue/src/i18n/ui-defaults.ts
- **crouton-core:** column presentation lives only in layout items  ([#486](https://github.com/GhentCDH/crouton/pull/486))
  columns no longer accept position, hideLabel,
  fieldInput.position or fieldInput.options.{colspan,rowspan,width,
  hideLabel,readonly,label}. They fail validation with a pointer to the
  'Column presentation -> layout items' section of migrate-to-next-alpha.md.
  - core: drop sortByPosition; no-layout contexts render in column order,
    computed columns follow the regular ones. buildFormControl stops
    reading column hideLabel.
  - codegen: classify no longer writes fieldInput.position.
  - api: resource.json patch no longer takes fieldInput.position.
  - editor: the canvas can't reorder or resize fields any more (it wrote
    column position/colspan) and the variant editor drops its position and
    colspan inputs. Placement editing returns with the layout-aware editor.
    vuedraggable removed."
  M	docs/.vuepress/public/schema/resource.schema.json
  M	docs/.vuepress/public/schema/v1/resource.schema.json
  M	packages/crouton-api/src/lib/crud/resource-file/PatchResourceJson.schema.ts
  M	packages/crouton-codegen/src/apply.test.ts
  M	packages/crouton-codegen/src/classify.test.ts
  M	packages/crouton-codegen/src/classify.ts
  M	packages/crouton-codegen/src/diff.test.ts
  M	packages/crouton-core/src/lib/layout/builders/form.builder.ts
  M	packages/crouton-core/src/lib/layout/builders/table.builder.ts
  M	packages/crouton-core/src/lib/layout/builders/view-helpers.ts
  M	packages/crouton-core/src/lib/layout/builders/view.builder.ts
  M	packages/crouton-core/src/lib/layout/resolve/calculated-placement.spec.ts
  M	packages/crouton-core/src/lib/layout/resolve/calculated-placement.ts
  M	packages/crouton-core/src/lib/layout/resolve/default-layout.spec.ts
  M	packages/crouton-core/src/lib/layout/resolve/default-layout.ts
  M	packages/crouton-core/src/lib/resource/CalculatedColumn.schema.ts
  M	packages/crouton-core/src/lib/resource/Column.ts
  M	packages/crouton-core/src/lib/resource/FieldInput.schema.ts
  M	packages/crouton-core/src/lib/resource/ResourceJson.layout-validation.spec.ts
  M	packages/crouton-core/src/lib/resource/ResourceJson.schema.ts
  M	packages/crouton-core/src/lib/resource/resource.schema.json
  M	packages/crouton-core/src/lib/resource/resource.schema.v1.json
  M	packages/crouton-core/src/lib/schema/column/column.utils.ts
  M	packages/crouton-core/src/lib/schema/column/form-control.ts
  M	packages/crouton-core/src/lib/view/index.ts
  M	packages/crouton-editor-vue/package.json
  M	packages/crouton-editor-vue/src/canvas/FormCanvasEditor.vue
  M	packages/crouton-editor-vue/src/canvas/FormFieldCard.properties.ts
  M	packages/crouton-editor-vue/src/canvas/FormFieldCard.vue
  M	packages/crouton-editor-vue/src/canvas/TableCanvasEditor.vue
  M	packages/crouton-editor-vue/src/canvas/TableColumnChip.vue
  M	packages/crouton-editor-vue/src/canvas/canvas-layout.ts
  M	packages/crouton-editor-vue/src/canvas/useCanvasFieldOps.ts
  D	packages/crouton-editor-vue/src/canvas/useColspanResize.ts
  M	packages/crouton-editor-vue/src/components/ResourceFieldVariantEditor.vue
  M	packages/crouton-editor-vue/src/components/ResourceJsonEditor.vue
  M	packages/crouton-editor-vue/src/index.ts
  M	packages/crouton-editor-vue/src/types/resource-schema-editor.types.ts
  M	packages/crouton-editor-vue/vite.config.ts
  M	pnpm-lock.yaml
- **crouton-core:** enum column defaults — single source of truth, labelKey/valueKey, warn on unknown  ([#214](https://github.com/GhentCDH/crouton/pull/214))
- **crouton-core:** restructure resource schema — flatten source, layout, operations, and lookup namespaces  ([#208](https://github.com/GhentCDH/crouton/pull/208))
- single items list per layout node, rowActions rename, table node settings  ([#202](https://github.com/GhentCDH/crouton/pull/202))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-rc.2 (2026-11-17)

### 🚀 Features

- **crouton-ui-vue:** native hover tooltips for Btn ([#526](https://github.com/GhentCDH/crouton/pull/526))

### 🩹 Fixes

- **crouton-ui-vue:** render select option labels as text, not HTML ([#515](https://github.com/GhentCDH/crouton/pull/515))
- **crouton-ui-vue:** make SubMenu a popover with honest semantics ([#520](https://github.com/GhentCDH/crouton/pull/520))
- **ui:** give icon-only buttons an accessible name ([#521](https://github.com/GhentCDH/crouton/pull/521))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-rc.1 (2026-11-16)

### 🚀 Features

- create api for the framework ([431de172](https://github.com/GhentCDH/crouton/commit/431de172))
- add crouton-vue ([6a3c3c58](https://github.com/GhentCDH/crouton/commit/6a3c3c58))
- add table actions ([b122dc4e](https://github.com/GhentCDH/crouton/commit/b122dc4e))
- add support for relation deep including ([624d1af0](https://github.com/GhentCDH/crouton/commit/624d1af0))
- cleanup styling ([6de416ab](https://github.com/GhentCDH/crouton/commit/6de416ab))
- update relation buttons ([bebb4862](https://github.com/GhentCDH/crouton/commit/bebb4862))
- cleanup the code ([73c7c656](https://github.com/GhentCDH/crouton/commit/73c7c656))
- overflow button ([de58d2f4](https://github.com/GhentCDH/crouton/commit/de58d2f4))
- update relation loaders ([5de71723](https://github.com/GhentCDH/crouton/commit/5de71723))
- add crouton cli ([51b1ed15](https://github.com/GhentCDH/crouton/commit/51b1ed15))
- support enum ([#3](https://github.com/GhentCDH/crouton/pull/3))
- add crouton forms vue ([#4](https://github.com/GhentCDH/crouton/pull/4))
- support multiple datasources ([#5](https://github.com/GhentCDH/crouton/pull/5))
- crouton sidebar configuration ([#6](https://github.com/GhentCDH/crouton/pull/6))
- crouton sidebar configuration ([b801a907](https://github.com/GhentCDH/crouton/commit/b801a907))
- improve filters ([#7](https://github.com/GhentCDH/crouton/pull/7))
- #34 add date range field for texts ([#8](https://github.com/GhentCDH/crouton/pull/8), [#34](https://github.com/GhentCDH/crouton/issues/34))
- custom renderes and title from config file ([#10](https://github.com/GhentCDH/crouton/pull/10))
- #11 add afterwrite hook ([#12](https://github.com/GhentCDH/crouton/pull/12), [#11](https://github.com/GhentCDH/crouton/issues/11))
- auto save form fields on edit ([#15](https://github.com/GhentCDH/crouton/pull/15))
- support custom rendering ([#20](https://github.com/GhentCDH/crouton/pull/20))
- add custom render support ([#26](https://github.com/GhentCDH/crouton/pull/26))
- add page service to crouton ([#30](https://github.com/GhentCDH/crouton/pull/30))
- add sorting on relations ([#31](https://github.com/GhentCDH/crouton/pull/31))
- add create-crouton and add-crouton    CLI tools ([#36](https://github.com/GhentCDH/crouton/pull/36))
- config.json ([4e71d4c8](https://github.com/GhentCDH/crouton/commit/4e71d4c8))
- default height for app.vue ([e34b27c9](https://github.com/GhentCDH/crouton/commit/e34b27c9))
- add separate PUT /:id and PATCH /:id support for CRUD resources ([#40](https://github.com/GhentCDH/crouton/pull/40))
- relation autocomplete as normal autocomplete ([e9cd67c2](https://github.com/GhentCDH/crouton/commit/e9cd67c2))
- status page ([#45](https://github.com/GhentCDH/crouton/pull/45))
- add fieldView/fieldTable column variants ([#46](https://github.com/GhentCDH/crouton/pull/46))
- update CroutonPlugin for initialization ([#53](https://github.com/GhentCDH/crouton/pull/53))
- add custom format renderer for field-level custom components ([#54](https://github.com/GhentCDH/crouton/pull/54))
- relation table renderer ([#55](https://github.com/GhentCDH/crouton/pull/55))
- support custom components in table cells ([#56](https://github.com/GhentCDH/crouton/pull/56))
- resource json editor component ([#57](https://github.com/GhentCDH/crouton/pull/57))
- relation table ([#59](https://github.com/GhentCDH/crouton/pull/59))
- expose buildviews ([867934b3](https://github.com/GhentCDH/crouton/commit/867934b3))
- table view canvas ([#64](https://github.com/GhentCDH/crouton/pull/64))
- draft & menu visibility endpoints + frontend controls ([#69](https://github.com/GhentCDH/crouton/pull/69))
- support default values ([#71](https://github.com/GhentCDH/crouton/pull/71))
- show enums on status page ([#73](https://github.com/GhentCDH/crouton/pull/73))
- update docs & update ui autosave ([#83](https://github.com/GhentCDH/crouton/pull/83))
- add i18n ([#86](https://github.com/GhentCDH/crouton/pull/86))
- use crouton form instead of autosaveform ([#87](https://github.com/GhentCDH/crouton/pull/87))
- only init crouton on first usage ([#90](https://github.com/GhentCDH/crouton/pull/90))
- security ([#91](https://github.com/GhentCDH/crouton/pull/91))
- security ([#92](https://github.com/GhentCDH/crouton/pull/92))
- add annotations ([5eed61d8](https://github.com/GhentCDH/crouton/commit/5eed61d8))
- add annotations ([be909e0e](https://github.com/GhentCDH/crouton/commit/be909e0e))
- crouton api controller prefix ([#100](https://github.com/GhentCDH/crouton/pull/100))
- crouton core auto kind ([#102](https://github.com/GhentCDH/crouton/pull/102))
- resource.json extension registry ([#101](https://github.com/GhentCDH/crouton/pull/101))
- type safety on resource config ([a6506d77](https://github.com/GhentCDH/crouton/commit/a6506d77))
- type safety on resource config ([5103c75f](https://github.com/GhentCDH/crouton/commit/5103c75f))
- export parseschema from crouton-vue ([9bb8667b](https://github.com/GhentCDH/crouton/commit/9bb8667b))
- external-route operations — proxy a resource op to an external api ([#111](https://github.com/GhentCDH/crouton/pull/111))
- custom adapter ([#110](https://github.com/GhentCDH/crouton/pull/110))
- remove upsert operation ([#113](https://github.com/GhentCDH/crouton/pull/113))
- layout section ([#103](https://github.com/GhentCDH/crouton/pull/103))
- encodeURIComponent on ids ([bcb5e4c9](https://github.com/GhentCDH/crouton/commit/bcb5e4c9))
- expose form message ([#119](https://github.com/GhentCDH/crouton/pull/119))
- beautify buttons ([fd19c2d0](https://github.com/GhentCDH/crouton/commit/fd19c2d0))
- expose datepicker ([8b7e7a2b](https://github.com/GhentCDH/crouton/commit/8b7e7a2b))
- dynamic default value tokens for fieldInput ([#129](https://github.com/GhentCDH/crouton/pull/129))
- defaults contract ([#132](https://github.com/GhentCDH/crouton/pull/132))
- disable browser cache ([#134](https://github.com/GhentCDH/crouton/pull/134))
- support resource in autocomplete ([e08352aa](https://github.com/GhentCDH/crouton/commit/e08352aa))
- add annotation-editor adapter ([7f6cdd8a](https://github.com/GhentCDH/crouton/commit/7f6cdd8a))
- make layout available in the frontend ([#167](https://github.com/GhentCDH/crouton/pull/167))
- unique async validation ([#165](https://github.com/GhentCDH/crouton/pull/165))
- update status view ([#174](https://github.com/GhentCDH/crouton/pull/174))
- make crouton usable by LLM agents ([#184](https://github.com/GhentCDH/crouton/pull/184))
- make crouton development LLM-friendly ([#185](https://github.com/GhentCDH/crouton/pull/185))
- Add e2e tests ([#120](https://github.com/GhentCDH/crouton/pull/120))
- move resourcedefinition to crouton-core ([#194](https://github.com/GhentCDH/crouton/pull/194))
- ⚠️  single items list per layout node, rowActions rename, table node settings ([#202](https://github.com/GhentCDH/crouton/pull/202))
- layout controls visibility — exhaustive layout items, codemod, editor, docs ([#203](https://github.com/GhentCDH/crouton/pull/203))
- table column & node options ([#207](https://github.com/GhentCDH/crouton/pull/207))
- relation config out of fieldInput → column.relation ([#211](https://github.com/GhentCDH/crouton/pull/211))
- container schema defaults ([#216](https://github.com/GhentCDH/crouton/pull/216))
- move i18n translation foundation to frontend ([#294](https://github.com/GhentCDH/crouton/pull/294))
- add in/not_in filter operators and autocomplete exclude option ([#371](https://github.com/GhentCDH/crouton/pull/371))
- dot-path includes, filter allowlist, and sub-resource ?q= search ([#373](https://github.com/GhentCDH/crouton/pull/373))
- disable forms not in sidebar ([#356](https://github.com/GhentCDH/crouton/pull/356), [#387](https://github.com/GhentCDH/crouton/pull/387))
- add yearOnly option to DateRangeControlRenderer ([#458](https://github.com/GhentCDH/crouton/pull/458))
- type appliedOptions in control renderers via ControlOptions<K> ([#462](https://github.com/GhentCDH/crouton/pull/462), [#461](https://github.com/GhentCDH/crouton/issues/461))
- **api:** honor sort and relation override on auto-included findOne … ([#66](https://github.com/GhentCDH/crouton/pull/66))
- **api:** auto-derive includes for manyToOne relations in sub-resources ([#80](https://github.com/GhentCDH/crouton/pull/80))
- **api:** forward search paths and filter allowlist into adapter and custom-repository contexts ([#388](https://github.com/GhentCDH/crouton/pull/388))
- **api:** introduce CrudContext base and shared context module ([#394](https://github.com/GhentCDH/crouton/pull/394))
- **api:** add toRepositoryContext helper and type tests ([#396](https://github.com/GhentCDH/crouton/pull/396))
- **api:** add buildCrudContext factory and thread config/dataSources into hook ctx ([#398](https://github.com/GhentCDH/crouton/pull/398))
- **api,core:** add dynamic ?include= query param for relations ([#270](https://github.com/GhentCDH/crouton/pull/270))
- **api,core,vue:** filter, search and sort on manyToOne relation columns ([#182](https://github.com/GhentCDH/crouton/pull/182))
- **api,core,vue:** on-demand eager loading for custom child relations ([#264](https://github.com/GhentCDH/crouton/pull/264), [#386](https://github.com/GhentCDH/crouton/pull/386))
- **auth:** scaffold auth-providers libs — project structure, types, schema- #389 ([#389](https://github.com/GhentCDH/crouton/pull/389))
- **auth:** implement auth-providers logic — libs, NestJS wiring, Vue OIDC flow ([#390](https://github.com/GhentCDH/crouton/pull/390))
- **auth:** configurable scopes and refresh token support ([#395](https://github.com/GhentCDH/crouton/pull/395))
- ⚠️  **auth:** Google/Microsoft login, login chooser, app logo ([#492](https://github.com/GhentCDH/crouton/pull/492))
- **canvas:** edit field options from visual canvas via right sidebar ([#65](https://github.com/GhentCDH/crouton/pull/65))
- **ci:** publish each package in a separate step with per-package release status ([#454](https://github.com/GhentCDH/crouton/pull/454))
- **cli:** run prisma-case-format after db pull for PascalCase models ([0d0ac8fb](https://github.com/GhentCDH/crouton/commit/0d0ac8fb))
- **cli:** normalize schema naming ([#61](https://github.com/GhentCDH/crouton/pull/61))
- **cli:** default new resources to non-draft; drop redundant relation fieldInput.type ([#72](https://github.com/GhentCDH/crouton/pull/72))
- **cli:** crouton db flow ([#177](https://github.com/GhentCDH/crouton/pull/177))
- **codegen:** include relations by default; hide the reverse side of a relation by default ([#75](https://github.com/GhentCDH/crouton/pull/75))
- **codegen:** render relations as autocomplete (manyToOne) or table (oneToMany) ([#96](https://github.com/GhentCDH/crouton/pull/96))
- **core:** build json_schema from column types when no schema.ts is present ([#115](https://github.com/GhentCDH/crouton/pull/115))
- **core:** support dot-path strings in operations.*.include ([#372](https://github.com/GhentCDH/crouton/pull/372))
- **core:** resource.json Blocks 6 & 7 — relations out of fieldInput, lookup.labels ([#374](https://github.com/GhentCDH/crouton/pull/374))
- **create-crouton:** add --prefix option for Nx subfolder layout ([9c49ef6f](https://github.com/GhentCDH/crouton/commit/9c49ef6f))
- **create-crouton:** scaffold a CI workflow that calls the shared workflow ([#475](https://github.com/GhentCDH/crouton/pull/475))
- **crouton-api:** add parseSchema — compile resource schema without … ([#108](https://github.com/GhentCDH/crouton/pull/108))
- **crouton-api:** add beforeFindAll and afterFindAll resource hooks ([#128](https://github.com/GhentCDH/crouton/pull/128))
- **crouton-api:** add CRUD E2E test suite with Testcontainers ([#173](https://github.com/GhentCDH/crouton/pull/173))
- **crouton-cli:** init db dev ([edbe5e86](https://github.com/GhentCDH/crouton/commit/edbe5e86))
- **crouton-cli:** use right package versions ([8146f3a4](https://github.com/GhentCDH/crouton/commit/8146f3a4))
- **crouton-cli:** add nx migrate support for resource.json schema migrations ([#457](https://github.com/GhentCDH/crouton/pull/457), [#455](https://github.com/GhentCDH/crouton/issues/455))
- ⚠️  **crouton-cli:** verb-noun command grammar with aggregates ([#499](https://github.com/GhentCDH/crouton/pull/499))
- **crouton-cli:** discover projects and pick one with --project or a prompt ([#503](https://github.com/GhentCDH/crouton/pull/503))
- **crouton-cli:** prompt for every create option ([#504](https://github.com/GhentCDH/crouton/pull/504))
- ⚠️  **crouton-cli:** implement crouton migrate codemods ([#505](https://github.com/GhentCDH/crouton/pull/505))
- **crouton-cli:** add crouton create project ([#508](https://github.com/GhentCDH/crouton/pull/508))
- **crouton-codegen:** default isList enum columns to multiSelect ([#272](https://github.com/GhentCDH/crouton/pull/272), [#275](https://github.com/GhentCDH/crouton/pull/275))
- **crouton-core:** configure package for npm publishing ([#43](https://github.com/GhentCDH/crouton/pull/43))
- **crouton-core:** type-safe fieldInput registry with per-type Zod schemas and $schema stamping ([#144](https://github.com/GhentCDH/crouton/pull/144))
- ⚠️  **crouton-core:** restructure resource schema — flatten source, layout, operations, and lookup namespaces ([#208](https://github.com/GhentCDH/crouton/pull/208))
- ⚠️  **crouton-core:** enum column defaults — single source of truth, labelKey/valueKey, warn on unknown ([#214](https://github.com/GhentCDH/crouton/pull/214))
- **crouton-core:** add readonly and sortId to layout item schemas ([#400](https://github.com/GhentCDH/crouton/pull/400))
- **crouton-core:** add getIn, assertDefined, UnknownRecord to utils/guards ([#436](https://github.com/GhentCDH/crouton/pull/436))
- **crouton-core:** allow fieldInput.options.values to restrict a shared enum ([#465](https://github.com/GhentCDH/crouton/pull/465), [#464](https://github.com/GhentCDH/crouton/issues/464))
- ⚠️  **crouton-core:** column presentation lives only in layout items ([#486](https://github.com/GhentCDH/crouton/pull/486))
- ⚠️  **crouton-core:** fix creatable/updatable and field-input type spellings ([#494](https://github.com/GhentCDH/crouton/pull/494))
- **crouton-core,crouton-api:** default emitObject and displayKey for… ([#147](https://github.com/GhentCDH/crouton/pull/147))
- **crouton-core,crouton-api:** fixture-driven tests for parseSchema ([#166](https://github.com/GhentCDH/crouton/pull/166))
- **crouton-core,crouton-forms-vue:** disabled and disabledWhen on ev… ([#232](https://github.com/GhentCDH/crouton/pull/232))
- **crouton-core,docs:** generate field-input option docs from Zod .m… ([#168](https://github.com/GhentCDH/crouton/pull/168))
- **crouton-editor-vue:** live drag-and-drop form canvas ([#58](https://github.com/GhentCDH/crouton/pull/58))
- **crouton-editor-vue:** align to post-PR-B/C resource-json schema ([#212](https://github.com/GhentCDH/crouton/pull/212))
- **crouton-forms-vue:** move CroutonForm logic and add FormDebug component ([#149](https://github.com/GhentCDH/crouton/pull/149))
- **crouton-forms-vue,crouton-vue:** move FormDebug into FormComponent ([#152](https://github.com/GhentCDH/crouton/pull/152))
- **crouton-prisma:** add crouton-prisma generator, replace zod-prism… ([#148](https://github.com/GhentCDH/crouton/pull/148))
- **crouton-vue:** add tableComponent prop to ResourceTable ([#99](https://github.com/GhentCDH/crouton/pull/99))
- **crouton-vue:** remove idType from FormDefResponse schema ([#114](https://github.com/GhentCDH/crouton/pull/114))
- **crouton-vue:** add global showErrors and debugValue config to CroutonPlugin ([#130](https://github.com/GhentCDH/crouton/pull/130))
- **crouton-vue:** redesign status page with issues-first layout ([#161](https://github.com/GhentCDH/crouton/pull/161))
- **crouton-vue:** add plugin i18n language restriction ([#218](https://github.com/GhentCDH/crouton/pull/218))
- **crouton-vue:** CRUD feedback status line in table toolbar ([#421](https://github.com/GhentCDH/crouton/pull/421))
- **crouton-vue:** action feedback in toolbar + fix i18n strings ([#426](https://github.com/GhentCDH/crouton/pull/426), [#425](https://github.com/GhentCDH/crouton/issues/425))
- **crouton-vue:** support warning severity in action results ([#512](https://github.com/GhentCDH/crouton/pull/512))
- **docs:** add live resource.json validator page ([#150](https://github.com/GhentCDH/crouton/pull/150))
- **e2e:** demo fields + phases 4/7/8 control, layout, i18n specs ([#423](https://github.com/GhentCDH/crouton/pull/423))
- **examples:** add book-collection demo app ([#133](https://github.com/GhentCDH/crouton/pull/133))
- **examples:** seed in-memory SQLite on backend startup ([#135](https://github.com/GhentCDH/crouton/pull/135))
- **forms:** add toggle control type ([#123](https://github.com/GhentCDH/crouton/pull/123))
- **forms-vue:** add date control with daisyUI datepicker ([#77](https://github.com/GhentCDH/crouton/pull/77))
- **i18n:** multilanguage support, UI translation layer, and e2e coverage ([#201](https://github.com/GhentCDH/crouton/pull/201))
- **resource:** version resource.json with auto-migration, JSON schema & draft flag ([#60](https://github.com/GhentCDH/crouton/pull/60))
- **status:** show sub-resources on /status page ([#276](https://github.com/GhentCDH/crouton/pull/276))
- **status:** expandable sub-resource rows with definition and form/view/table preview ([#278](https://github.com/GhentCDH/crouton/pull/278))
- **vue-ui:** move the vue ui to crouton instead of external ([#186](https://github.com/GhentCDH/crouton/pull/186))
- **vue-ui:** move the vue ui to crouton instead of external ([#187](https://github.com/GhentCDH/crouton/pull/187))

### 🩹 Fixes

- 18 fix form validation ([#27](https://github.com/GhentCDH/crouton/pull/27), [#18](https://github.com/GhentCDH/crouton/issues/18))
- 18 fix form validation frontend ([#29](https://github.com/GhentCDH/crouton/pull/29), [#18](https://github.com/GhentCDH/crouton/issues/18))
- build + linking of the style.css ([c8eaf366](https://github.com/GhentCDH/crouton/commit/c8eaf366))
- cjs error ([98409f13](https://github.com/GhentCDH/crouton/commit/98409f13))
- styling error ([65921b0e](https://github.com/GhentCDH/crouton/commit/65921b0e))
- styling ([a36c41d2](https://github.com/GhentCDH/crouton/commit/a36c41d2))
- relation requirements ([15d0cfdd](https://github.com/GhentCDH/crouton/commit/15d0cfdd))
- relation errors ([#34](https://github.com/GhentCDH/crouton/pull/34))
- dropNullableFromRfequired ([ddae67c3](https://github.com/GhentCDH/crouton/commit/ddae67c3))
- add BigInt ([#37](https://github.com/GhentCDH/crouton/pull/37))
- scope create-crouton and add-crouton under @ghentcdh ([d41a9a3f](https://github.com/GhentCDH/crouton/commit/d41a9a3f))
- styling ([ed56c0e1](https://github.com/GhentCDH/crouton/commit/ed56c0e1))
- publish CLI packages from dist directory ([1dad20f6](https://github.com/GhentCDH/crouton/commit/1dad20f6))
- warning on displayvalue ([f8a81624](https://github.com/GhentCDH/crouton/commit/f8a81624))
- building crouton-api ([0f7a0adf](https://github.com/GhentCDH/crouton/commit/0f7a0adf))
- resource table and display ([1a40029c](https://github.com/GhentCDH/crouton/commit/1a40029c))
- patch request ([697ea160](https://github.com/GhentCDH/crouton/commit/697ea160))
- multiple http request on edit ([#49](https://github.com/GhentCDH/crouton/pull/49))
- auto-save PATCH sends only changed fields instead of full form ([#50](https://github.com/GhentCDH/crouton/pull/50))
- resolve broken relation control mapping for sub-resources ([#51](https://github.com/GhentCDH/crouton/pull/51))
- redirect to main route ([#52](https://github.com/GhentCDH/crouton/pull/52))
- order sections by sectionOrder to work findOne ([eed0148f](https://github.com/GhentCDH/crouton/commit/eed0148f))
- resource schemas ([#67](https://github.com/GhentCDH/crouton/pull/67))
- deps ([#68](https://github.com/GhentCDH/crouton/pull/68))
- preserve prisma relation writes in hooks ([#79](https://github.com/GhentCDH/crouton/pull/79))
- hide errors on new form ([#84](https://github.com/GhentCDH/crouton/pull/84))
- hide errors on new form ([#85](https://github.com/GhentCDH/crouton/pull/85))
- release ([d683ad7f](https://github.com/GhentCDH/crouton/commit/d683ad7f))
- circulair dependency ([#93](https://github.com/GhentCDH/crouton/pull/93))
- smaller issues ([#97](https://github.com/GhentCDH/crouton/pull/97))
- inline form ([b5e8f6f2](https://github.com/GhentCDH/crouton/commit/b5e8f6f2))
- exports ([c1b304dc](https://github.com/GhentCDH/crouton/commit/c1b304dc))
- relase ([44dbed88](https://github.com/GhentCDH/crouton/commit/44dbed88))
- tests ([51956d96](https://github.com/GhentCDH/crouton/commit/51956d96))
- external op uri not used in API payload; rename route→uri ([#112](https://github.com/GhentCDH/crouton/pull/112))
- build ([56979af9](https://github.com/GhentCDH/crouton/commit/56979af9))
- valid when no data is avalable ([88742ac7](https://github.com/GhentCDH/crouton/commit/88742ac7))
- Add `prisma-case-format` as a real dependency; resolve bin via `createRequire` to avoid silent ad-hoc npx download failures that left schemas in snake_case ([#127](https://github.com/GhentCDH/crouton/pull/127))
- validation pipe ([adb31eee](https://github.com/GhentCDH/crouton/commit/adb31eee))
- demo app ([1fe06bd7](https://github.com/GhentCDH/crouton/commit/1fe06bd7))
- crouton vue ts errors ([#138](https://github.com/GhentCDH/crouton/pull/138))
- crouton vue ts errors 2 ([#139](https://github.com/GhentCDH/crouton/pull/139))
- click area button ([#143](https://github.com/GhentCDH/crouton/pull/143))
- no close on invalid form ([#155](https://github.com/GhentCDH/crouton/pull/155))
- docs resourcejson validator ([a1a0ac9b](https://github.com/GhentCDH/crouton/commit/a1a0ac9b))
- build ([da4c6d0c](https://github.com/GhentCDH/crouton/commit/da4c6d0c))
- publish crouton prisma ([60e00530](https://github.com/GhentCDH/crouton/commit/60e00530))
- publish crouton prisma ([babb906c](https://github.com/GhentCDH/crouton/commit/babb906c))
- optional ([cfad8a92](https://github.com/GhentCDH/crouton/commit/cfad8a92))
- add repository url to package.json ([0be2d86e](https://github.com/GhentCDH/crouton/commit/0be2d86e))
- hiddenInForm columns must not appear in form JSON schema ([#158](https://github.com/GhentCDH/crouton/pull/158))
- create form ([a4421742](https://github.com/GhentCDH/crouton/commit/a4421742))
- form-def.schema ([1255ce60](https://github.com/GhentCDH/crouton/commit/1255ce60))
- table actions ([#175](https://github.com/GhentCDH/crouton/pull/175))
- search on relations ([#189](https://github.com/GhentCDH/crouton/pull/189))
- styles ([a9891bba](https://github.com/GhentCDH/crouton/commit/a9891bba))
- migration guide ([b9438597](https://github.com/GhentCDH/crouton/commit/b9438597))
- publish crouton-cli ([0e8ef728](https://github.com/GhentCDH/crouton/commit/0e8ef728))
- formcomponent files ([e1ed88f2](https://github.com/GhentCDH/crouton/commit/e1ed88f2))
- relation columns visible in auto-generated table/view schema ([#235](https://github.com/GhentCDH/crouton/pull/235))
- preserve autocompleteResource and repair createChild foreignKey injection ([#239](https://github.com/GhentCDH/crouton/pull/239))
- lower vee-validate peer dep floor to >=5.0.0-beta.0 ([#237](https://github.com/GhentCDH/crouton/pull/237))
- 244 empty string null ([#257](https://github.com/GhentCDH/crouton/pull/257), [#244](https://github.com/GhentCDH/crouton/issues/244))
- command references that does not exist ([#259](https://github.com/GhentCDH/crouton/pull/259))
- 243 column position ([#258](https://github.com/GhentCDH/crouton/pull/258), [#244](https://github.com/GhentCDH/crouton/issues/244), [#243](https://github.com/GhentCDH/crouton/issues/243))
- #240 sourcetable and sourcedatabase ([#261](https://github.com/GhentCDH/crouton/pull/261), [#240](https://github.com/GhentCDH/crouton/issues/240))
- confirm before deleting relation record from chip ([#266](https://github.com/GhentCDH/crouton/pull/266))
- restore publish metadata dropped by the knip PR ([#366](https://github.com/GhentCDH/crouton/pull/366), [#367](https://github.com/GhentCDH/crouton/pull/367))
- tests ([987be53a](https://github.com/GhentCDH/crouton/commit/987be53a))
- tests ([0acc2ed9](https://github.com/GhentCDH/crouton/commit/0acc2ed9))
- layout.form/view with only container renders empty form ([#459](https://github.com/GhentCDH/crouton/pull/459))
- keep edit modal open on nested Escape and flush autosave on close ([#466](https://github.com/GhentCDH/crouton/pull/466))
- keep unsaved edits when relation change refreshes record ([#467](https://github.com/GhentCDH/crouton/pull/467))
- **api:** serialize Prisma Decimal fields as numbers in JSON responses ([#121](https://github.com/GhentCDH/crouton/pull/121))
- **api:** propagate display field from child resource.json in buildSubResources ([#122](https://github.com/GhentCDH/crouton/pull/122))
- **api:** coerce inbound number/string to Prisma.Decimal in ZodValida… ([#124](https://github.com/GhentCDH/crouton/pull/124))
- **api:** handle manyToMany relations and fix foreignKey casing in sub-resource builder ([#180](https://github.com/GhentCDH/crouton/pull/180))
- **api:** correct hook context on custom resources ([#359](https://github.com/GhentCDH/crouton/pull/359))
- **api:** use case-insensitive mode for ?q= text search ([#375](https://github.com/GhentCDH/crouton/pull/375))
- **auth:** map resource_access client roles and use rolesClaim in frontend ([#420](https://github.com/GhentCDH/crouton/pull/420))
- **auth:** JWKS local token verification with audience validation ([#433](https://github.com/GhentCDH/crouton/pull/433))
- **auth-nest:** type profile and done in MicrosoftStrategy validate ([#431](https://github.com/GhentCDH/crouton/pull/431))
- **auth-vue:** persist OIDC session in localStorage for refresh token support ([#432](https://github.com/GhentCDH/crouton/pull/432))
- **autocomplete:** resolve stored id back to its label on edit ([#82](https://github.com/GhentCDH/crouton/pull/82))
- **book-collection-e2e:** eliminate no-non-null-assertion lint warnings ([#470](https://github.com/GhentCDH/crouton/pull/470))
- **ci:** publish the fixed release group in one command, with the alpha dist-tag ([#478](https://github.com/GhentCDH/crouton/pull/478))
- **cli:** add generated workspace deps to frontend and backend apps ([#41](https://github.com/GhentCDH/crouton/pull/41))
- **cli:** resolve project scope from root only, not workspace parent ([#126](https://github.com/GhentCDH/crouton/pull/126))
- **codegen:** replace prisma db pull with contract infer for Prisma 7 ([788afe62](https://github.com/GhentCDH/crouton/commit/788afe62))
- **codegen:** load .env in crouton, remove dotenv import from config template ([b635eab0](https://github.com/GhentCDH/crouton/commit/b635eab0))
- **codegen:** resolve local prisma binary to avoid npx version mismatch ([00625d14](https://github.com/GhentCDH/crouton/commit/00625d14))
- **codegen:** load .env from schema dir so --prefix datasources are found ([#160](https://github.com/GhentCDH/crouton/pull/160))
- **codegen:** fix ESM barrel files after zod-prisma-types generation ([#159](https://github.com/GhentCDH/crouton/pull/159))
- **core:** map Prisma Decimal, BigInt, and Buffer to correct JSON schema types ([#76](https://github.com/GhentCDH/crouton/pull/76))
- **core:** detect Decimal instanceof when custom message is present ([#125](https://github.com/GhentCDH/crouton/pull/125))
- **core:** keep a non-empty table for relation-only columns ([#358](https://github.com/GhentCDH/crouton/pull/358))
- **core:** nest sub-resource resourceUri under parent route ([#483](https://github.com/GhentCDH/crouton/pull/483), [#482](https://github.com/GhentCDH/crouton/issues/482))
- **create-crouton:** remove crouton-core dep, add database URL prompt ([fab1ea86](https://github.com/GhentCDH/crouton/commit/fab1ea86))
- **create-crouton:** use getRuntimeConfig for API_URL in frontend template ([e1fd0d94](https://github.com/GhentCDH/crouton/commit/e1fd0d94))
- **create-crouton:** fixes ([#183](https://github.com/GhentCDH/crouton/pull/183))
- **create-crouton:** read dev ports from .env and route API via /api proxy ([#490](https://github.com/GhentCDH/crouton/pull/490))
- **crouton-api:** fix cjs output ([b21d6924](https://github.com/GhentCDH/crouton/commit/b21d6924))
- **crouton-api:** create-crouton ([#39](https://github.com/GhentCDH/crouton/pull/39))
- **crouton-api:** fix display mode ([8c783759](https://github.com/GhentCDH/crouton/commit/8c783759))
- **crouton-api:** exclude manyToOne relations from _count in findAll ([31d0c328](https://github.com/GhentCDH/crouton/commit/31d0c328))
- **crouton-api:** include manyToOne relations and config.include ([#42](https://github.com/GhentCDH/crouton/pull/42))
- **crouton-api:** use config.id ?? config.route for payload id field ([#107](https://github.com/GhentCDH/crouton/pull/107))
- **crouton-api:** derive childModel from linked resource.json model f… ([#142](https://github.com/GhentCDH/crouton/pull/142))
- **crouton-api:** use resolveTableActions for tableActions in buildViewsPayload ([#169](https://github.com/GhentCDH/crouton/pull/169))
- **crouton-api:** use __filename check for IS_ESM instead of import.meta ([#171](https://github.com/GhentCDH/crouton/pull/171))
- **crouton-api:** move _count into include instead of top-level findM… ([#170](https://github.com/GhentCDH/crouton/pull/170))
- **crouton-api:** read source.model for foreignKey derivation in buil… ([#215](https://github.com/GhentCDH/crouton/pull/215))
- **crouton-api:** propagate computed-column calculatedColumns to sub-resource ([#228](https://github.com/GhentCDH/crouton/pull/228))
- **crouton-api:** detect SQL dialect for computed column placeholders — fixes SQLite ([#256](https://github.com/GhentCDH/crouton/pull/256), [#245](https://github.com/GhentCDH/crouton/issues/245))
- **crouton-api:** exclude computed columns from search paths ([#265](https://github.com/GhentCDH/crouton/pull/265))
- **crouton-api:** replace non-null assertions with guard checks ([#442](https://github.com/GhentCDH/crouton/pull/442))
- **crouton-api:** eliminate no-non-null-assertion lint warnings ([#471](https://github.com/GhentCDH/crouton/pull/471))
- **crouton-api,crouton-core:** propagate display field through sub-resource schemas ([#117](https://github.com/GhentCDH/crouton/pull/117))
- **crouton-api,crouton-forms-vue:** ESM loader for .ts files and nullable date rendering ([#151](https://github.com/GhentCDH/crouton/pull/151))
- **crouton-cli:** type command opts and fix non-null assertions ([#439](https://github.com/GhentCDH/crouton/pull/439))
- **crouton-codegen:** remove non-null assertions and unsafe-access warnings in tests ([#441](https://github.com/GhentCDH/crouton/pull/441))
- **crouton-codegen:** discover nested sub-resources for migrate/validate ([#516](https://github.com/GhentCDH/crouton/pull/516))
- **crouton-core:** flatten resource extensions to top level ([#105](https://github.com/GhentCDH/crouton/pull/105))
- **crouton-core:** return empty table view for columnless resources ([#106](https://github.com/GhentCDH/crouton/pull/106))
- **crouton-core:** render number/integer columns with correct control… ([#141](https://github.com/GhentCDH/crouton/pull/141))
- **crouton-core:** use date/dateTime control format for date columns ([#145](https://github.com/GhentCDH/crouton/pull/145))
- **crouton-core:** normalize JSON Schema fragment shorthands in colum… ([#157](https://github.com/GhentCDH/crouton/pull/157))
- **crouton-core:** honour sortable/defaultSort inside table wrapper layouts ([#199](https://github.com/GhentCDH/crouton/pull/199))
- **crouton-core:** add migrate errors for all removed root keys ([#213](https://github.com/GhentCDH/crouton/pull/213))
- **crouton-core:** layout.view/form container-only node no longer hides all columns ([#242](https://github.com/GhentCDH/crouton/pull/242), [#254](https://github.com/GhentCDH/crouton/pull/254))
- **crouton-core:** remove payload-builder wrappers by fixing relationType assignability ([#295](https://github.com/GhentCDH/crouton/pull/295))
- **crouton-core:** clear named-as-default and unused var lint warnings ([#438](https://github.com/GhentCDH/crouton/pull/438))
- **crouton-core:** eliminate all no-non-null-assertion and no-unused-vars lint warnings ([#473](https://github.com/GhentCDH/crouton/pull/473))
- ⚠️  **crouton-core:** open custom pages via per-context display modes ([#495](https://github.com/GhentCDH/crouton/pull/495))
- **crouton-core:** allow relation paths in operations.findAll.filter ([#514](https://github.com/GhentCDH/crouton/pull/514))
- **crouton-core,crouton-api:** exclude computed columns from buildLayouts to prevent duplication in table ([#247](https://github.com/GhentCDH/crouton/pull/247), [#251](https://github.com/GhentCDH/crouton/pull/251))
- **crouton-core,crouton-api:** default computed column type to 'string' instead of 'number' ([#248](https://github.com/GhentCDH/crouton/pull/248), [#253](https://github.com/GhentCDH/crouton/pull/253))
- **crouton-core,crouton-vue:** render relation displayKey in table cells ([#497](https://github.com/GhentCDH/crouton/pull/497))
- **crouton-forms-vue:** match nullable scalar types in schemaTypeIs ([#153](https://github.com/GhentCDH/crouton/pull/153))
- **crouton-forms-vue:** match integer renderer for nullable anyOf integer schema ([#154](https://github.com/GhentCDH/crouton/pull/154))
- **crouton-forms-vue:** revalidate form after autocomplete selection ([3ade7832](https://github.com/GhentCDH/crouton/commit/3ade7832))
- **crouton-forms-vue:** guard parseDate with ISO_DATE_RE to prevent year strings like '1990' rendering as dates ([#249](https://github.com/GhentCDH/crouton/pull/249), [#250](https://github.com/GhentCDH/crouton/pull/250))
- **crouton-forms-vue:** type useFetchOption and spec — eliminate any usage ([#444](https://github.com/GhentCDH/crouton/pull/444))
- **crouton-forms-vue:** type useReadonlyBinding composable — eliminate any usage ([#445](https://github.com/GhentCDH/crouton/pull/445))
- **crouton-forms-vue:** type form composables — eliminate any usage ([#449](https://github.com/GhentCDH/crouton/pull/449))
- **crouton-forms-vue:** type control renderer components — eliminate any usage ([#450](https://github.com/GhentCDH/crouton/pull/450))
- **crouton-ui-vue:** remove all explicit-any and non-null-assertion warnings ([#440](https://github.com/GhentCDH/crouton/pull/440))
- **crouton-vue:** react to query param changes in page display mode ([1df4b00d](https://github.com/GhentCDH/crouton/commit/1df4b00d))
- **crouton-vue:** declare vee-validate as a dependency ([b53f3317](https://github.com/GhentCDH/crouton/commit/b53f3317))
- **crouton-vue:** default showErrors to false ([b7d4332e](https://github.com/GhentCDH/crouton/commit/b7d4332e))
- **crouton-vue:** export DatePicker from crouton-forms-vue re-export ([c31a8d95](https://github.com/GhentCDH/crouton/commit/c31a8d95))
- **crouton-vue:** add missing externals to rolldown config ([8fee992c](https://github.com/GhentCDH/crouton/commit/8fee992c))
- **crouton-vue:** bundle internal workspace packages instead of marking as external ([f9dc5735](https://github.com/GhentCDH/crouton/commit/f9dc5735))
- **crouton-vue:** inline crouton-ui-vue types in published dist ([#209](https://github.com/GhentCDH/crouton/pull/209))
- **crouton-vue:** add custom onView in relationInline ([#361](https://github.com/GhentCDH/crouton/pull/361))
- **crouton-vue:** type composables and utils — eliminate any usage ([#448](https://github.com/GhentCDH/crouton/pull/448))
- **crouton-vue:** type resource.actions.ts — eliminate any usage ([#443](https://github.com/GhentCDH/crouton/pull/443))
- **crouton-vue:** eliminate any usage in layout, forms, dev-tools, status ([#451](https://github.com/GhentCDH/crouton/pull/451))
- **crouton-vue:** type relation components — eliminate any usage ([#447](https://github.com/GhentCDH/crouton/pull/447))
- **crouton-vue:** type resource API layer — eliminate any in api/resource/modal/uri files ([#446](https://github.com/GhentCDH/crouton/pull/446))
- **crouton-vue:** ship complete type declarations for bundled private packages ([#469](https://github.com/GhentCDH/crouton/pull/469))
- **crouton-vue:** eliminate no-explicit-any and no-unsafe-* lint warnings ([#472](https://github.com/GhentCDH/crouton/pull/472))
- **crouton-vue:** translate sub-resource labels via parent-scoped bundle keys ([#496](https://github.com/GhentCDH/crouton/pull/496))
- **e2e:** extract typed disableAnimations helper, remove page:any in visual-regression specs ([#434](https://github.com/GhentCDH/crouton/pull/434))
- **editor-vue,backend:** remove explicit any warnings ([#435](https://github.com/GhentCDH/crouton/pull/435))
- **enum-registry:** resolve enumsFile relative to configDir and propa… ([#172](https://github.com/GhentCDH/crouton/pull/172))
- **eslint:** configure no-unused-vars to ignore _-prefixed vars and rest siblings ([#437](https://github.com/GhentCDH/crouton/pull/437))
- **nx:** add build targetDefault dependsOn ^build for correct task ordering ([99904970](https://github.com/GhentCDH/crouton/commit/99904970))
- **table:** clear button and undefined filter values in toolbar search ([#131](https://github.com/GhentCDH/crouton/pull/131))
- **table:** fix search and filter inputs never firing due to inheritAttrs:false ([93c3c6e5](https://github.com/GhentCDH/crouton/commit/93c3c6e5))
- **vue:** unwrap isDev ComputedRef in templates ([#74](https://github.com/GhentCDH/crouton/pull/74))
- **vue:** show customComponent in readonly modal and fix schema 404s ([#363](https://github.com/GhentCDH/crouton/pull/363))
- **vue:** forward custom onView handler in RelationInline to RelationButton ([#369](https://github.com/GhentCDH/crouton/pull/369))

### 🔥 Performance

- **crouton-core:** memoize resource schema and dedupe search-field lifting ([#493](https://github.com/GhentCDH/crouton/pull/493))

### ⚠️  Breaking Changes

- **crouton-cli:** implement crouton migrate codemods  ([#505](https://github.com/GhentCDH/crouton/pull/505))
  crouton migrate no longer prints the migration guide.
- **crouton-core:** fix creatable/updatable and field-input type spellings  ([#494](https://github.com/GhentCDH/crouton/pull/494))
- **crouton-cli:** verb-noun command grammar with aggregates  ([#499](https://github.com/GhentCDH/crouton/pull/499))
  removed `crouton create-resource` (→ `create resource`),
  `crouton create-datasource` (→ `create datasource`), `crouton translations init`
  (→ `init translations`), `crouton translations update` (→ `update translations`),
  `crouton validate <paths>` (→ `validate resources <paths>`) and the
  `-p/--prefix` flag (→ `-p/--project`)."
  M	README.md
  M	docs/guide/1.getting-started/index.md
  M	docs/guide/1.getting-started/manual-setup.md
  M	docs/guide/2.resources/custom-resource.md
  M	docs/guide/3.backend/data-sources.md
  M	docs/guide/4.frontend/translations.md
  M	docs/guide/5.tooling/cli.md
  M	docs/guide/6.recipes/add-enum-select.md
  M	docs/guide/6.recipes/add-resource.md
  M	docs/guide/6.recipes/common-mistakes.md
  M	docs/guide/6.recipes/config-only-resource.md
  M	docs/guide/6.recipes/custom-field-input.md
  M	docs/guide/README.md
  M	docs/guide/reference/packages.md
  M	packages/create-crouton/src/runner.ts
  D	packages/crouton-cli/src/commands/create-datasource.ts
  D	packages/crouton-cli/src/commands/create-resource.ts
  A	packages/crouton-cli/src/commands/create.ts
  A	packages/crouton-cli/src/commands/init.ts
  M	packages/crouton-cli/src/commands/migrate.command.ts
  A	packages/crouton-cli/src/commands/shared.ts
  D	packages/crouton-cli/src/commands/translations-update.command.ts
  D	packages/crouton-cli/src/commands/translations.ts
  M	packages/crouton-cli/src/commands/update.ts
  M	packages/crouton-cli/src/commands/validate.command.ts
  M	packages/crouton-cli/src/create-datasource/runner.ts
  M	packages/crouton-cli/src/create-resource/runner.ts
  M	packages/crouton-cli/src/index.ts
  M	packages/crouton-cli/src/scaffold/scaffold-files.ts
  M	packages/crouton-cli/src/translations/runner.ts
  M	packages/crouton-codegen/src/config.ts
  M	packages/crouton-codegen/src/datasource-scaffold.ts
  M	packages/crouton-core/agent-docs/1.getting-started/index.md
  M	packages/crouton-core/agent-docs/1.getting-started/manual-setup.md
  M	packages/crouton-core/agent-docs/2.resources/custom-resource.md
  M	packages/crouton-core/agent-docs/3.backend/data-sources.md
  M	packages/crouton-core/agent-docs/4.frontend/translations.md
  M	packages/crouton-core/agent-docs/5.tooling/cli.md
  M	packages/crouton-core/agent-docs/6.recipes/add-enum-select.md
  M	packages/crouton-core/agent-docs/6.recipes/add-resource.md
  M	packages/crouton-core/agent-docs/6.recipes/common-mistakes.md
  M	packages/crouton-core/agent-docs/6.recipes/config-only-resource.md
  M	packages/crouton-core/agent-docs/6.recipes/custom-field-input.md
  M	packages/crouton-core/agent-docs/reference/packages.md
- **crouton-core:** open custom pages via per-context display modes  ([#495](https://github.com/GhentCDH/crouton/pull/495))
  `/definition` and `/schemas` (resource and sub-resource)
  now emit `display.form.mode` / `display.view.mode` instead of `display.mode`."
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.author.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.author.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.category.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.category.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.loan.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.loan.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.user.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.user.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-flags.item.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-flags.item.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-types.product.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-types.product.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/enum-column.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/enum-column.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/include.article.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/include.article.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-custom.page.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-custom.page.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-prisma.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-prisma.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-many.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-many.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-one.loan.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-one.loan.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-custom-in-prisma.groups.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-custom-in-prisma.groups.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-prisma-in-prisma.group.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-prisma-in-prisma.group.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/sub-resource-schemas.spec.ts
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.author.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.author.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.category.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.category.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.loan.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.loan.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.user.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.user.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-flags.item.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-flags.item.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-types.product.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-types.product.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/enum-column.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/enum-column.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/include.article.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/include.article.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-custom.page.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-custom.page.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-prisma.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-prisma.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-many.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-many.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-one.loan.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-one.loan.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-custom-in-prisma.groups.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-custom-in-prisma.groups.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-prisma-in-prisma.group.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-prisma-in-prisma.group.schemas.json
  M	packages/crouton-core/src/lib/compile/payload-builders.spec.ts
  M	packages/crouton-core/src/lib/compile/payload-builders.ts
  M	packages/crouton-core/src/lib/schema/response/resource-definition.schema.ts
  M	packages/crouton-core/src/lib/schema/response/view.schema.ts
  M	packages/crouton-core/test-fixtures/resources/sub-custom-in-prisma/groups/expense/resource.json
  M	packages/crouton-prisma/src/generator.ts
  A	packages/crouton-vue/src/resource/resource.actions.spec.ts
  M	packages/crouton-vue/src/resource/resource.actions.ts
- **auth:** Google/Microsoft login, login chooser, app logo  ([#492](https://github.com/GhentCDH/crouton/pull/492))
  roles.allowedDomains is now enforced. Providers with
  <PROVIDER>_CLIENT_SECRET + _CALLBACK_URL now log in server-side and
  require CROUTON_AUTH_SECRET at startup.
  * fix(auth-nest): guard OAuth callback verifier lookup against non-function values
  Addresses CodeQL js/unvalidated-dynamic-method-call on the provider id taken from the callback URL."
  M	CHANGELOG.md
  M	docs/.vuepress/public/schema/auth-provider.schema.json
  M	docs/.vuepress/public/schema/crouton.schema.json
  M	docs/.vuepress/public/schema/v1/crouton.schema.json
  M	docs/guide/3.backend/authentication.md
  M	libs/auth-nest/src/lib/auth-middleware.guard.ts
  M	libs/auth-nest/src/lib/auth.controller.ts
  M	libs/auth-nest/src/lib/provider-oauth2.guard.ts
  M	libs/auth-nest/src/lib/strategies/bearer.strategy.ts
  M	libs/auth-nest/src/lib/strategies/google.strategy.ts
  M	libs/auth-nest/src/lib/strategies/microsoft.strategy.ts
  M	libs/auth-nest/src/lib/strategies/openidconnect.strategy.ts
  A	libs/auth-nest/src/lib/strategies/session.strategy.ts
  M	libs/auth-nest/src/lib/strategy-loader.ts
  M	libs/auth-vue/src/index.ts
  M	libs/auth-vue/src/lib/setup-auth.ts
  M	libs/auth-vue/src/lib/use-auth.ts
  M	libs/auth/src/index.ts
  M	libs/auth/src/lib/claim-mapping.spec.ts
  M	libs/auth/src/lib/claim-mapping.ts
  M	libs/auth/src/lib/loader.ts
  A	libs/auth/src/lib/presets.spec.ts
  M	libs/auth/src/lib/presets.ts
  M	libs/auth/src/lib/public-config.spec.ts
  M	libs/auth/src/lib/public-config.ts
  M	libs/auth/src/lib/schema.ts
  A	libs/auth/src/lib/session.spec.ts
  A	libs/auth/src/lib/session.ts
  M	libs/auth/src/lib/types.ts
  M	libs/auth/src/lib/verifier.spec.ts
  M	libs/auth/src/lib/verifier.ts
  M	libs/auth/src/server.ts
  M	packages/crouton-api/src/lib/crouton-api.module.ts
  M	packages/crouton-api/src/lib/crud/app-layout/app-layout.builder.ts
  M	packages/crouton-api/src/lib/crud/app-layout/app-layout.controller.ts
  M	packages/crouton-auth/src/lib/auth-provider.schema.json
  M	packages/crouton-core/agent-docs/3.backend/authentication.md
  M	packages/crouton-core/src/lib/config/CroutonConfig.schema.ts
  M	packages/crouton-core/src/lib/config/crouton.schema.json
  M	packages/crouton-ui-vue/src/shell/shell.component.vue
  A	packages/crouton-vue/src/auth/LoginView.vue
  M	packages/crouton-vue/src/composables/useCrouton.ts
  M	packages/crouton-vue/src/i18n/ui-defaults.ts
- **crouton-core:** column presentation lives only in layout items  ([#486](https://github.com/GhentCDH/crouton/pull/486))
  columns no longer accept position, hideLabel,
  fieldInput.position or fieldInput.options.{colspan,rowspan,width,
  hideLabel,readonly,label}. They fail validation with a pointer to the
  'Column presentation -> layout items' section of migrate-to-next-alpha.md.
  - core: drop sortByPosition; no-layout contexts render in column order,
    computed columns follow the regular ones. buildFormControl stops
    reading column hideLabel.
  - codegen: classify no longer writes fieldInput.position.
  - api: resource.json patch no longer takes fieldInput.position.
  - editor: the canvas can't reorder or resize fields any more (it wrote
    column position/colspan) and the variant editor drops its position and
    colspan inputs. Placement editing returns with the layout-aware editor.
    vuedraggable removed."
  M	docs/.vuepress/public/schema/resource.schema.json
  M	docs/.vuepress/public/schema/v1/resource.schema.json
  M	packages/crouton-api/src/lib/crud/resource-file/PatchResourceJson.schema.ts
  M	packages/crouton-codegen/src/apply.test.ts
  M	packages/crouton-codegen/src/classify.test.ts
  M	packages/crouton-codegen/src/classify.ts
  M	packages/crouton-codegen/src/diff.test.ts
  M	packages/crouton-core/src/lib/layout/builders/form.builder.ts
  M	packages/crouton-core/src/lib/layout/builders/table.builder.ts
  M	packages/crouton-core/src/lib/layout/builders/view-helpers.ts
  M	packages/crouton-core/src/lib/layout/builders/view.builder.ts
  M	packages/crouton-core/src/lib/layout/resolve/calculated-placement.spec.ts
  M	packages/crouton-core/src/lib/layout/resolve/calculated-placement.ts
  M	packages/crouton-core/src/lib/layout/resolve/default-layout.spec.ts
  M	packages/crouton-core/src/lib/layout/resolve/default-layout.ts
  M	packages/crouton-core/src/lib/resource/CalculatedColumn.schema.ts
  M	packages/crouton-core/src/lib/resource/Column.ts
  M	packages/crouton-core/src/lib/resource/FieldInput.schema.ts
  M	packages/crouton-core/src/lib/resource/ResourceJson.layout-validation.spec.ts
  M	packages/crouton-core/src/lib/resource/ResourceJson.schema.ts
  M	packages/crouton-core/src/lib/resource/resource.schema.json
  M	packages/crouton-core/src/lib/resource/resource.schema.v1.json
  M	packages/crouton-core/src/lib/schema/column/column.utils.ts
  M	packages/crouton-core/src/lib/schema/column/form-control.ts
  M	packages/crouton-core/src/lib/view/index.ts
  M	packages/crouton-editor-vue/package.json
  M	packages/crouton-editor-vue/src/canvas/FormCanvasEditor.vue
  M	packages/crouton-editor-vue/src/canvas/FormFieldCard.properties.ts
  M	packages/crouton-editor-vue/src/canvas/FormFieldCard.vue
  M	packages/crouton-editor-vue/src/canvas/TableCanvasEditor.vue
  M	packages/crouton-editor-vue/src/canvas/TableColumnChip.vue
  M	packages/crouton-editor-vue/src/canvas/canvas-layout.ts
  M	packages/crouton-editor-vue/src/canvas/useCanvasFieldOps.ts
  D	packages/crouton-editor-vue/src/canvas/useColspanResize.ts
  M	packages/crouton-editor-vue/src/components/ResourceFieldVariantEditor.vue
  M	packages/crouton-editor-vue/src/components/ResourceJsonEditor.vue
  M	packages/crouton-editor-vue/src/index.ts
  M	packages/crouton-editor-vue/src/types/resource-schema-editor.types.ts
  M	packages/crouton-editor-vue/vite.config.ts
  M	pnpm-lock.yaml
- **crouton-core:** enum column defaults — single source of truth, labelKey/valueKey, warn on unknown  ([#214](https://github.com/GhentCDH/crouton/pull/214))
- **crouton-core:** restructure resource schema — flatten source, layout, operations, and lookup namespaces  ([#208](https://github.com/GhentCDH/crouton/pull/208))
- single items list per layout node, rowActions rename, table node settings  ([#202](https://github.com/GhentCDH/crouton/pull/202))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.93 (2026-11-13)

### 🚀 Features

- ⚠️  **auth:** Google/Microsoft login, login chooser, app logo ([#492](https://github.com/GhentCDH/crouton/pull/492))
- ⚠️  **crouton-cli:** verb-noun command grammar with aggregates ([#499](https://github.com/GhentCDH/crouton/pull/499))
- ⚠️  **crouton-core:** column presentation lives only in layout items ([#486](https://github.com/GhentCDH/crouton/pull/486))
- ⚠️  **crouton-core:** fix creatable/updatable and field-input type spellings ([#494](https://github.com/GhentCDH/crouton/pull/494))

### 🩹 Fixes

- **ci:** publish the fixed release group in one command, with the alpha dist-tag ([#478](https://github.com/GhentCDH/crouton/pull/478))
- **core:** nest sub-resource resourceUri under parent route ([#483](https://github.com/GhentCDH/crouton/pull/483), [#482](https://github.com/GhentCDH/crouton/issues/482))
- **create-crouton:** read dev ports from .env and route API via /api proxy ([#490](https://github.com/GhentCDH/crouton/pull/490))
- ⚠️  **crouton-core:** open custom pages via per-context display modes ([#495](https://github.com/GhentCDH/crouton/pull/495))
- **crouton-core,crouton-vue:** render relation displayKey in table cells ([#497](https://github.com/GhentCDH/crouton/pull/497))
- **crouton-vue:** translate sub-resource labels via parent-scoped bundle keys ([#496](https://github.com/GhentCDH/crouton/pull/496))

### 🔥 Performance

- **crouton-core:** memoize resource schema and dedupe search-field lifting ([#493](https://github.com/GhentCDH/crouton/pull/493))

### ⚠️  Breaking Changes

- **crouton-core:** fix creatable/updatable and field-input type spellings  ([#494](https://github.com/GhentCDH/crouton/pull/494))
- **crouton-cli:** verb-noun command grammar with aggregates  ([#499](https://github.com/GhentCDH/crouton/pull/499))
  removed `crouton create-resource` (→ `create resource`),
  `crouton create-datasource` (→ `create datasource`), `crouton translations init`
  (→ `init translations`), `crouton translations update` (→ `update translations`),
  `crouton validate <paths>` (→ `validate resources <paths>`) and the
  `-p/--prefix` flag (→ `-p/--project`)."
  M	README.md
  M	docs/guide/1.getting-started/index.md
  M	docs/guide/1.getting-started/manual-setup.md
  M	docs/guide/2.resources/custom-resource.md
  M	docs/guide/3.backend/data-sources.md
  M	docs/guide/4.frontend/translations.md
  M	docs/guide/5.tooling/cli.md
  M	docs/guide/6.recipes/add-enum-select.md
  M	docs/guide/6.recipes/add-resource.md
  M	docs/guide/6.recipes/common-mistakes.md
  M	docs/guide/6.recipes/config-only-resource.md
  M	docs/guide/6.recipes/custom-field-input.md
  M	docs/guide/README.md
  M	docs/guide/reference/packages.md
  M	packages/create-crouton/src/runner.ts
  D	packages/crouton-cli/src/commands/create-datasource.ts
  D	packages/crouton-cli/src/commands/create-resource.ts
  A	packages/crouton-cli/src/commands/create.ts
  A	packages/crouton-cli/src/commands/init.ts
  M	packages/crouton-cli/src/commands/migrate.command.ts
  A	packages/crouton-cli/src/commands/shared.ts
  D	packages/crouton-cli/src/commands/translations-update.command.ts
  D	packages/crouton-cli/src/commands/translations.ts
  M	packages/crouton-cli/src/commands/update.ts
  M	packages/crouton-cli/src/commands/validate.command.ts
  M	packages/crouton-cli/src/create-datasource/runner.ts
  M	packages/crouton-cli/src/create-resource/runner.ts
  M	packages/crouton-cli/src/index.ts
  M	packages/crouton-cli/src/scaffold/scaffold-files.ts
  M	packages/crouton-cli/src/translations/runner.ts
  M	packages/crouton-codegen/src/config.ts
  M	packages/crouton-codegen/src/datasource-scaffold.ts
  M	packages/crouton-core/agent-docs/1.getting-started/index.md
  M	packages/crouton-core/agent-docs/1.getting-started/manual-setup.md
  M	packages/crouton-core/agent-docs/2.resources/custom-resource.md
  M	packages/crouton-core/agent-docs/3.backend/data-sources.md
  M	packages/crouton-core/agent-docs/4.frontend/translations.md
  M	packages/crouton-core/agent-docs/5.tooling/cli.md
  M	packages/crouton-core/agent-docs/6.recipes/add-enum-select.md
  M	packages/crouton-core/agent-docs/6.recipes/add-resource.md
  M	packages/crouton-core/agent-docs/6.recipes/common-mistakes.md
  M	packages/crouton-core/agent-docs/6.recipes/config-only-resource.md
  M	packages/crouton-core/agent-docs/6.recipes/custom-field-input.md
  M	packages/crouton-core/agent-docs/reference/packages.md
- **crouton-core:** open custom pages via per-context display modes  ([#495](https://github.com/GhentCDH/crouton/pull/495))
  `/definition` and `/schemas` (resource and sub-resource)
  now emit `display.form.mode` / `display.view.mode` instead of `display.mode`."
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.author.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.author.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.category.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.category.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.loan.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.loan.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.user.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/book-collection.user.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-flags.item.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-flags.item.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-types.product.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/column-types.product.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/enum-column.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/enum-column.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/include.article.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/include.article.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-custom.page.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-custom.page.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-prisma.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/minimal-prisma.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-many.book.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-many.book.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-one.loan.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/relation-many-to-one.loan.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-custom-in-prisma.groups.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-custom-in-prisma.groups.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-prisma-in-prisma.group.definition.json
  M	packages/crouton-api/src/lib/crud/schemas/__snapshots__/schemas/sub-prisma-in-prisma.group.schemas.json
  M	packages/crouton-api/src/lib/crud/schemas/sub-resource-schemas.spec.ts
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.author.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.author.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.category.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.category.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.loan.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.loan.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.user.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/book-collection.user.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-flags.item.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-flags.item.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-types.product.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/column-types.product.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/enum-column.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/enum-column.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/include.article.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/include.article.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-custom.page.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-custom.page.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-prisma.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/minimal-prisma.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-many.book.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-many.book.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-one.loan.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/relation-many-to-one.loan.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-custom-in-prisma.groups.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-custom-in-prisma.groups.schemas.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-prisma-in-prisma.group.definition.json
  M	packages/crouton-core/src/lib/compile/__snapshots__/parse-schema/sub-prisma-in-prisma.group.schemas.json
  M	packages/crouton-core/src/lib/compile/payload-builders.spec.ts
  M	packages/crouton-core/src/lib/compile/payload-builders.ts
  M	packages/crouton-core/src/lib/schema/response/resource-definition.schema.ts
  M	packages/crouton-core/src/lib/schema/response/view.schema.ts
  M	packages/crouton-core/test-fixtures/resources/sub-custom-in-prisma/groups/expense/resource.json
  M	packages/crouton-prisma/src/generator.ts
  A	packages/crouton-vue/src/resource/resource.actions.spec.ts
  M	packages/crouton-vue/src/resource/resource.actions.ts
- **auth:** Google/Microsoft login, login chooser, app logo  ([#492](https://github.com/GhentCDH/crouton/pull/492))
  roles.allowedDomains is now enforced. Providers with
  <PROVIDER>_CLIENT_SECRET + _CALLBACK_URL now log in server-side and
  require CROUTON_AUTH_SECRET at startup.
  * fix(auth-nest): guard OAuth callback verifier lookup against non-function values
  Addresses CodeQL js/unvalidated-dynamic-method-call on the provider id taken from the callback URL."
  M	CHANGELOG.md
  M	docs/.vuepress/public/schema/auth-provider.schema.json
  M	docs/.vuepress/public/schema/crouton.schema.json
  M	docs/.vuepress/public/schema/v1/crouton.schema.json
  M	docs/guide/3.backend/authentication.md
  M	libs/auth-nest/src/lib/auth-middleware.guard.ts
  M	libs/auth-nest/src/lib/auth.controller.ts
  M	libs/auth-nest/src/lib/provider-oauth2.guard.ts
  M	libs/auth-nest/src/lib/strategies/bearer.strategy.ts
  M	libs/auth-nest/src/lib/strategies/google.strategy.ts
  M	libs/auth-nest/src/lib/strategies/microsoft.strategy.ts
  M	libs/auth-nest/src/lib/strategies/openidconnect.strategy.ts
  A	libs/auth-nest/src/lib/strategies/session.strategy.ts
  M	libs/auth-nest/src/lib/strategy-loader.ts
  M	libs/auth-vue/src/index.ts
  M	libs/auth-vue/src/lib/setup-auth.ts
  M	libs/auth-vue/src/lib/use-auth.ts
  M	libs/auth/src/index.ts
  M	libs/auth/src/lib/claim-mapping.spec.ts
  M	libs/auth/src/lib/claim-mapping.ts
  M	libs/auth/src/lib/loader.ts
  A	libs/auth/src/lib/presets.spec.ts
  M	libs/auth/src/lib/presets.ts
  M	libs/auth/src/lib/public-config.spec.ts
  M	libs/auth/src/lib/public-config.ts
  M	libs/auth/src/lib/schema.ts
  A	libs/auth/src/lib/session.spec.ts
  A	libs/auth/src/lib/session.ts
  M	libs/auth/src/lib/types.ts
  M	libs/auth/src/lib/verifier.spec.ts
  M	libs/auth/src/lib/verifier.ts
  M	libs/auth/src/server.ts
  M	packages/crouton-api/src/lib/crouton-api.module.ts
  M	packages/crouton-api/src/lib/crud/app-layout/app-layout.builder.ts
  M	packages/crouton-api/src/lib/crud/app-layout/app-layout.controller.ts
  M	packages/crouton-auth/src/lib/auth-provider.schema.json
  M	packages/crouton-core/agent-docs/3.backend/authentication.md
  M	packages/crouton-core/src/lib/config/CroutonConfig.schema.ts
  M	packages/crouton-core/src/lib/config/crouton.schema.json
  M	packages/crouton-ui-vue/src/shell/shell.component.vue
  A	packages/crouton-vue/src/auth/LoginView.vue
  M	packages/crouton-vue/src/composables/useCrouton.ts
  M	packages/crouton-vue/src/i18n/ui-defaults.ts
- **crouton-core:** column presentation lives only in layout items  ([#486](https://github.com/GhentCDH/crouton/pull/486))
  columns no longer accept position, hideLabel,
  fieldInput.position or fieldInput.options.{colspan,rowspan,width,
  hideLabel,readonly,label}. They fail validation with a pointer to the
  'Column presentation -> layout items' section of migrate-to-next-alpha.md.
  - core: drop sortByPosition; no-layout contexts render in column order,
    computed columns follow the regular ones. buildFormControl stops
    reading column hideLabel.
  - codegen: classify no longer writes fieldInput.position.
  - api: resource.json patch no longer takes fieldInput.position.
  - editor: the canvas can't reorder or resize fields any more (it wrote
    column position/colspan) and the variant editor drops its position and
    colspan inputs. Placement editing returns with the layout-aware editor.
    vuedraggable removed."
  M	docs/.vuepress/public/schema/resource.schema.json
  M	docs/.vuepress/public/schema/v1/resource.schema.json
  M	packages/crouton-api/src/lib/crud/resource-file/PatchResourceJson.schema.ts
  M	packages/crouton-codegen/src/apply.test.ts
  M	packages/crouton-codegen/src/classify.test.ts
  M	packages/crouton-codegen/src/classify.ts
  M	packages/crouton-codegen/src/diff.test.ts
  M	packages/crouton-core/src/lib/layout/builders/form.builder.ts
  M	packages/crouton-core/src/lib/layout/builders/table.builder.ts
  M	packages/crouton-core/src/lib/layout/builders/view-helpers.ts
  M	packages/crouton-core/src/lib/layout/builders/view.builder.ts
  M	packages/crouton-core/src/lib/layout/resolve/calculated-placement.spec.ts
  M	packages/crouton-core/src/lib/layout/resolve/calculated-placement.ts
  M	packages/crouton-core/src/lib/layout/resolve/default-layout.spec.ts
  M	packages/crouton-core/src/lib/layout/resolve/default-layout.ts
  M	packages/crouton-core/src/lib/resource/CalculatedColumn.schema.ts
  M	packages/crouton-core/src/lib/resource/Column.ts
  M	packages/crouton-core/src/lib/resource/FieldInput.schema.ts
  M	packages/crouton-core/src/lib/resource/ResourceJson.layout-validation.spec.ts
  M	packages/crouton-core/src/lib/resource/ResourceJson.schema.ts
  M	packages/crouton-core/src/lib/resource/resource.schema.json
  M	packages/crouton-core/src/lib/resource/resource.schema.v1.json
  M	packages/crouton-core/src/lib/schema/column/column.utils.ts
  M	packages/crouton-core/src/lib/schema/column/form-control.ts
  M	packages/crouton-core/src/lib/view/index.ts
  M	packages/crouton-editor-vue/package.json
  M	packages/crouton-editor-vue/src/canvas/FormCanvasEditor.vue
  M	packages/crouton-editor-vue/src/canvas/FormFieldCard.properties.ts
  M	packages/crouton-editor-vue/src/canvas/FormFieldCard.vue
  M	packages/crouton-editor-vue/src/canvas/TableCanvasEditor.vue
  M	packages/crouton-editor-vue/src/canvas/TableColumnChip.vue
  M	packages/crouton-editor-vue/src/canvas/canvas-layout.ts
  M	packages/crouton-editor-vue/src/canvas/useCanvasFieldOps.ts
  D	packages/crouton-editor-vue/src/canvas/useColspanResize.ts
  M	packages/crouton-editor-vue/src/components/ResourceFieldVariantEditor.vue
  M	packages/crouton-editor-vue/src/components/ResourceJsonEditor.vue
  M	packages/crouton-editor-vue/src/index.ts
  M	packages/crouton-editor-vue/src/types/resource-schema-editor.types.ts
  M	packages/crouton-editor-vue/vite.config.ts
  M	pnpm-lock.yaml

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.92 (2026-11-12)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.91 (2026-11-12)

### 🚀 Features

- **create-crouton:** scaffold a CI workflow that calls the shared workflow ([#475](https://github.com/GhentCDH/crouton/pull/475))

### 🩹 Fixes

- **book-collection-e2e:** eliminate no-non-null-assertion lint warnings ([#470](https://github.com/GhentCDH/crouton/pull/470))
- **crouton-api:** eliminate no-non-null-assertion lint warnings ([#471](https://github.com/GhentCDH/crouton/pull/471))
- **crouton-core:** eliminate all no-non-null-assertion and no-unused-vars lint warnings ([#473](https://github.com/GhentCDH/crouton/pull/473))
- **crouton-vue:** ship complete type declarations for bundled private packages ([#469](https://github.com/GhentCDH/crouton/pull/469))
- **crouton-vue:** eliminate no-explicit-any and no-unsafe-* lint warnings ([#472](https://github.com/GhentCDH/crouton/pull/472))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.90 (2026-11-10)

### 🚀 Features

- add yearOnly option to DateRangeControlRenderer ([#458](https://github.com/GhentCDH/crouton/pull/458))
- type appliedOptions in control renderers via ControlOptions<K> ([#462](https://github.com/GhentCDH/crouton/pull/462), [#461](https://github.com/GhentCDH/crouton/issues/461))
- **ci:** publish each package in a separate step with per-package release status ([#454](https://github.com/GhentCDH/crouton/pull/454))
- **crouton-cli:** add nx migrate support for resource.json schema migrations ([#457](https://github.com/GhentCDH/crouton/pull/457), [#455](https://github.com/GhentCDH/crouton/issues/455))
- **crouton-core:** allow fieldInput.options.values to restrict a shared enum ([#465](https://github.com/GhentCDH/crouton/pull/465), [#464](https://github.com/GhentCDH/crouton/issues/464))

### 🩹 Fixes

- layout.form/view with only container renders empty form ([#459](https://github.com/GhentCDH/crouton/pull/459))
- keep edit modal open on nested Escape and flush autosave on close ([#466](https://github.com/GhentCDH/crouton/pull/466))
- keep unsaved edits when relation change refreshes record ([#467](https://github.com/GhentCDH/crouton/pull/467))
- **crouton-api:** replace non-null assertions with guard checks ([#442](https://github.com/GhentCDH/crouton/pull/442))
- **crouton-forms-vue:** type useFetchOption and spec — eliminate any usage ([#444](https://github.com/GhentCDH/crouton/pull/444))
- **crouton-forms-vue:** type useReadonlyBinding composable — eliminate any usage ([#445](https://github.com/GhentCDH/crouton/pull/445))
- **crouton-forms-vue:** type form composables — eliminate any usage ([#449](https://github.com/GhentCDH/crouton/pull/449))
- **crouton-forms-vue:** type control renderer components — eliminate any usage ([#450](https://github.com/GhentCDH/crouton/pull/450))
- **crouton-ui-vue:** remove all explicit-any and non-null-assertion warnings ([#440](https://github.com/GhentCDH/crouton/pull/440))
- **crouton-vue:** type composables and utils — eliminate any usage ([#448](https://github.com/GhentCDH/crouton/pull/448))
- **crouton-vue:** type resource.actions.ts — eliminate any usage ([#443](https://github.com/GhentCDH/crouton/pull/443))
- **crouton-vue:** eliminate any usage in layout, forms, dev-tools, status ([#451](https://github.com/GhentCDH/crouton/pull/451))
- **crouton-vue:** type relation components — eliminate any usage ([#447](https://github.com/GhentCDH/crouton/pull/447))
- **crouton-vue:** type resource API layer — eliminate any in api/resource/modal/uri files ([#446](https://github.com/GhentCDH/crouton/pull/446))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.89 (2026-11-09)

### 🚀 Features

- move i18n translation foundation to frontend ([#294](https://github.com/GhentCDH/crouton/pull/294))
- add in/not_in filter operators and autocomplete exclude option ([#371](https://github.com/GhentCDH/crouton/pull/371))
- dot-path includes, filter allowlist, and sub-resource ?q= search ([#373](https://github.com/GhentCDH/crouton/pull/373))
- disable forms not in sidebar ([#356](https://github.com/GhentCDH/crouton/pull/356), [#387](https://github.com/GhentCDH/crouton/pull/387))
- **api:** forward search paths and filter allowlist into adapter and custom-repository contexts ([#388](https://github.com/GhentCDH/crouton/pull/388))
- **api:** introduce CrudContext base and shared context module ([#394](https://github.com/GhentCDH/crouton/pull/394))
- **api:** add toRepositoryContext helper and type tests ([#396](https://github.com/GhentCDH/crouton/pull/396))
- **api:** add buildCrudContext factory and thread config/dataSources into hook ctx ([#398](https://github.com/GhentCDH/crouton/pull/398))
- **api,core:** add dynamic ?include= query param for relations ([#270](https://github.com/GhentCDH/crouton/pull/270))
- **api,core,vue:** on-demand eager loading for custom child relations ([#264](https://github.com/GhentCDH/crouton/pull/264), [#386](https://github.com/GhentCDH/crouton/pull/386))
- **auth:** scaffold auth-providers libs — project structure, types, schema- #389 ([#389](https://github.com/GhentCDH/crouton/pull/389))
- **auth:** implement auth-providers logic — libs, NestJS wiring, Vue OIDC flow ([#390](https://github.com/GhentCDH/crouton/pull/390))
- **auth:** configurable scopes and refresh token support ([#395](https://github.com/GhentCDH/crouton/pull/395))
- **core:** support dot-path strings in operations.*.include ([#372](https://github.com/GhentCDH/crouton/pull/372))
- **core:** resource.json Blocks 6 & 7 — relations out of fieldInput, lookup.labels ([#374](https://github.com/GhentCDH/crouton/pull/374))
- **crouton-codegen:** default isList enum columns to multiSelect ([#272](https://github.com/GhentCDH/crouton/pull/272), [#275](https://github.com/GhentCDH/crouton/pull/275))
- **crouton-core:** add readonly and sortId to layout item schemas ([#400](https://github.com/GhentCDH/crouton/pull/400))
- **crouton-core:** add getIn, assertDefined, UnknownRecord to utils/guards ([#436](https://github.com/GhentCDH/crouton/pull/436))
- **crouton-core,crouton-forms-vue:** disabled and disabledWhen on ev… ([#232](https://github.com/GhentCDH/crouton/pull/232))
- **crouton-vue:** CRUD feedback status line in table toolbar ([#421](https://github.com/GhentCDH/crouton/pull/421))
- **crouton-vue:** action feedback in toolbar + fix i18n strings ([#426](https://github.com/GhentCDH/crouton/pull/426), [#425](https://github.com/GhentCDH/crouton/issues/425))
- **e2e:** demo fields + phases 4/7/8 control, layout, i18n specs ([#423](https://github.com/GhentCDH/crouton/pull/423))
- **status:** show sub-resources on /status page ([#276](https://github.com/GhentCDH/crouton/pull/276))
- **status:** expandable sub-resource rows with definition and form/view/table preview ([#278](https://github.com/GhentCDH/crouton/pull/278))

### 🩹 Fixes

- relation columns visible in auto-generated table/view schema ([#235](https://github.com/GhentCDH/crouton/pull/235))
- preserve autocompleteResource and repair createChild foreignKey injection ([#239](https://github.com/GhentCDH/crouton/pull/239))
- lower vee-validate peer dep floor to >=5.0.0-beta.0 ([#237](https://github.com/GhentCDH/crouton/pull/237))
- 244 empty string null ([#257](https://github.com/GhentCDH/crouton/pull/257), [#244](https://github.com/GhentCDH/crouton/issues/244))
- command references that does not exist ([#259](https://github.com/GhentCDH/crouton/pull/259))
- 243 column position ([#258](https://github.com/GhentCDH/crouton/pull/258), [#244](https://github.com/GhentCDH/crouton/issues/244), [#243](https://github.com/GhentCDH/crouton/issues/243))
- #240 sourcetable and sourcedatabase ([#261](https://github.com/GhentCDH/crouton/pull/261), [#240](https://github.com/GhentCDH/crouton/issues/240))
- confirm before deleting relation record from chip ([#266](https://github.com/GhentCDH/crouton/pull/266))
- restore publish metadata dropped by the knip PR ([#366](https://github.com/GhentCDH/crouton/pull/366), [#367](https://github.com/GhentCDH/crouton/pull/367))
- tests ([987be53](https://github.com/GhentCDH/crouton/commit/987be53))
- tests ([0acc2ed](https://github.com/GhentCDH/crouton/commit/0acc2ed))
- **api:** correct hook context on custom resources ([#359](https://github.com/GhentCDH/crouton/pull/359))
- **api:** use case-insensitive mode for ?q= text search ([#375](https://github.com/GhentCDH/crouton/pull/375))
- **auth:** map resource_access client roles and use rolesClaim in frontend ([#420](https://github.com/GhentCDH/crouton/pull/420))
- **auth:** JWKS local token verification with audience validation ([#433](https://github.com/GhentCDH/crouton/pull/433))
- **auth-nest:** type profile and done in MicrosoftStrategy validate ([#431](https://github.com/GhentCDH/crouton/pull/431))
- **auth-vue:** persist OIDC session in localStorage for refresh token support ([#432](https://github.com/GhentCDH/crouton/pull/432))
- **core:** keep a non-empty table for relation-only columns ([#358](https://github.com/GhentCDH/crouton/pull/358))
- **crouton-api:** detect SQL dialect for computed column placeholders — fixes SQLite ([#256](https://github.com/GhentCDH/crouton/pull/256), [#245](https://github.com/GhentCDH/crouton/issues/245))
- **crouton-api:** exclude computed columns from search paths ([#265](https://github.com/GhentCDH/crouton/pull/265))
- **crouton-cli:** type command opts and fix non-null assertions ([#439](https://github.com/GhentCDH/crouton/pull/439))
- **crouton-codegen:** remove non-null assertions and unsafe-access warnings in tests ([#441](https://github.com/GhentCDH/crouton/pull/441))
- **crouton-core:** layout.view/form container-only node no longer hides all columns ([#242](https://github.com/GhentCDH/crouton/pull/242), [#254](https://github.com/GhentCDH/crouton/pull/254))
- **crouton-core:** remove payload-builder wrappers by fixing relationType assignability ([#295](https://github.com/GhentCDH/crouton/pull/295))
- **crouton-core:** clear named-as-default and unused var lint warnings ([#438](https://github.com/GhentCDH/crouton/pull/438))
- **crouton-core,crouton-api:** exclude computed columns from buildLayouts to prevent duplication in table ([#247](https://github.com/GhentCDH/crouton/pull/247), [#251](https://github.com/GhentCDH/crouton/pull/251))
- **crouton-core,crouton-api:** default computed column type to 'string' instead of 'number' ([#248](https://github.com/GhentCDH/crouton/pull/248), [#253](https://github.com/GhentCDH/crouton/pull/253))
- **crouton-forms-vue:** guard parseDate with ISO_DATE_RE to prevent year strings like '1990' rendering as dates ([#249](https://github.com/GhentCDH/crouton/pull/249), [#250](https://github.com/GhentCDH/crouton/pull/250))
- **crouton-vue:** add custom onView in relationInline ([#361](https://github.com/GhentCDH/crouton/pull/361))
- **e2e:** extract typed disableAnimations helper, remove page:any in visual-regression specs ([#434](https://github.com/GhentCDH/crouton/pull/434))
- **editor-vue,backend:** remove explicit any warnings ([#435](https://github.com/GhentCDH/crouton/pull/435))
- **eslint:** configure no-unused-vars to ignore _-prefixed vars and rest siblings ([#437](https://github.com/GhentCDH/crouton/pull/437))
- **vue:** show customComponent in readonly modal and fix schema 404s ([#363](https://github.com/GhentCDH/crouton/pull/363))
- **vue:** forward custom onView handler in RelationInline to RelationButton ([#369](https://github.com/GhentCDH/crouton/pull/369))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.88 (2026-10-21)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.87 (2026-10-21)

### 🚀 Features

- table column & node options ([#207](https://github.com/GhentCDH/crouton/pull/207))
- relation config out of fieldInput → column.relation ([#211](https://github.com/GhentCDH/crouton/pull/211))
- container schema defaults ([#216](https://github.com/GhentCDH/crouton/pull/216))
- ⚠️  **crouton-core:** restructure resource schema — flatten source, layout, operations, and lookup namespaces ([#208](https://github.com/GhentCDH/crouton/pull/208))
- ⚠️  **crouton-core:** enum column defaults — single source of truth, labelKey/valueKey, warn on unknown ([#214](https://github.com/GhentCDH/crouton/pull/214))
- **crouton-editor-vue:** align to post-PR-B/C resource-json schema ([#212](https://github.com/GhentCDH/crouton/pull/212))
- **crouton-vue:** add plugin i18n language restriction ([#218](https://github.com/GhentCDH/crouton/pull/218))

### 🩹 Fixes

- formcomponent files ([e1ed88f](https://github.com/GhentCDH/crouton/commit/e1ed88f))
- **crouton-api:** read source.model for foreignKey derivation in buil… ([#215](https://github.com/GhentCDH/crouton/pull/215))
- **crouton-api:** propagate computed-column calculatedColumns to sub-resource ([#228](https://github.com/GhentCDH/crouton/pull/228))
- **crouton-core:** add migrate errors for all removed root keys ([#213](https://github.com/GhentCDH/crouton/pull/213))

### ⚠️  Breaking Changes

- **crouton-core:** enum column defaults — single source of truth, labelKey/valueKey, warn on unknown  ([#214](https://github.com/GhentCDH/crouton/pull/214))
- **crouton-core:** restructure resource schema — flatten source, layout, operations, and lookup namespaces  ([#208](https://github.com/GhentCDH/crouton/pull/208))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## Internal refactor — module consolidation (PRs #217–#227)

**No changes to `resource.json` format, HTTP routes, or OpenAPI document.**

All public `@ghentcdh/crouton-*` exports remain available (re-export bridges kept; will be removed in a later cleanup).

Canonical module locations after this refactor:

| Concern | Canonical location |
|---------|--------------------|
| JSON Schema utilities | `crouton-core/schema/json/` |
| JSON Forms builders, `ControlType` | `crouton-core/schema/ui/` |
| Column → form-control / table-cell | `crouton-core/schema/column/` |
| Response payload contracts | `crouton-core/schema/response/` |
| `ListRequest`, `SortDirEnum`, filters | `crouton-core/request/` |
| Layout schema + builders | `crouton-core/layout/` |
| API data access | `crouton-api/crud/data-access/` |
| API dev endpoints | `crouton-api/crud/dev/` (registered only when `IS_DEV`) |
| `loadConfig`/`findConfigPath` | `crouton-codegen/src/config.ts` |

Duplicate export count reduced from 152 → 140 (72 known bridges in allowlist, 0 untracked violations).

---

## 0.0.1-alpha.86 (2026-10-19)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.85 (2026-10-19)

### 🩹 Fixes

- **crouton-vue:** inline crouton-ui-vue types in published dist ([#209](https://github.com/GhentCDH/crouton/pull/209))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.84 (2026-10-16)

### 🩹 Fixes

- publish crouton-cli ([0e8ef72](https://github.com/GhentCDH/crouton/commit/0e8ef72))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.83 (2026-10-16)

### 🚀 Features

- make crouton usable by LLM agents ([#184](https://github.com/GhentCDH/crouton/pull/184))
- make crouton development LLM-friendly ([#185](https://github.com/GhentCDH/crouton/pull/185))
- Add e2e tests ([#120](https://github.com/GhentCDH/crouton/pull/120))
- move resourcedefinition to crouton-core ([#194](https://github.com/GhentCDH/crouton/pull/194))
- ⚠️  single items list per layout node, rowActions rename, table node settings ([#202](https://github.com/GhentCDH/crouton/pull/202))
- layout controls visibility — exhaustive layout items, codemod, editor, docs ([#203](https://github.com/GhentCDH/crouton/pull/203))
- **api,core,vue:** filter, search and sort on manyToOne relation columns ([#182](https://github.com/GhentCDH/crouton/pull/182))
- **i18n:** multilanguage support, UI translation layer, and e2e coverage ([#201](https://github.com/GhentCDH/crouton/pull/201))
- **vue-ui:** move the vue ui to crouton instead of external ([#186](https://github.com/GhentCDH/crouton/pull/186))
- **vue-ui:** move the vue ui to crouton instead of external ([#187](https://github.com/GhentCDH/crouton/pull/187))

### 🩹 Fixes

- search on relations ([#189](https://github.com/GhentCDH/crouton/pull/189))
- styles ([a9891bb](https://github.com/GhentCDH/crouton/commit/a9891bb))
- migration guide ([b943859](https://github.com/GhentCDH/crouton/commit/b943859))
- **api:** handle manyToMany relations and fix foreignKey casing in sub-resource builder ([#180](https://github.com/GhentCDH/crouton/pull/180))
- **create-crouton:** fixes ([#183](https://github.com/GhentCDH/crouton/pull/183))
- **crouton-core:** honour sortable/defaultSort inside table wrapper layouts ([#199](https://github.com/GhentCDH/crouton/pull/199))

### ⚠️  Breaking Changes

- single items list per layout node, rowActions rename, table node settings  ([#202](https://github.com/GhentCDH/crouton/pull/202))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## [Unreleased] — Breaking changes

### 💥 `display` / `modalSize` → `layout.form.container` / `layout.view.container`

- Root-level `display` and `modalSize` removed; move to `layout.form.container`/`layout.view.container` and `containerSize`

### 💥 `showInLookup` → `lookup.labels`

- Column-level `showInLookup` removed; replace with resource-level `lookup: { labels: [...], separator? }`

### 💥 Root `include` → `operations.findAll.include` / `operations.findOne.include`

- Top-level `include` removed; move to `operations.findAll.include` (and optionally `findOne.include` for a separate set)
- `findOne` falls back to `findAll.include` when its own `include` is absent

### 💥 `model` / `table` / `database` / `idType` → `source.*`

- Root-level datasource fields removed; move to `source: { model, dbTable, datasource, idType }`

### 💥 `calculatedColumns` → `columns[id].computed`

- Top-level `calculatedColumns` array removed; add `computed: { sql, type? }` directly to the column definition
- All other fields (`label`, `hiddenInTable`, `position`, `fieldInput`, …) remain on the column

### 💥 Layout: `controls` → `items`, `actions` → `rowActions`

- Single `items` list per layout node (order preserved)
- Table settings on the `type: "table"` node
- `actions` → `rowActions`; compiled `Table.options.actions` → `Table.options.tableActions`
- `schemaVersion` stays 1; table heading via `title`/`label` on the table node
- Bug fix: `sortable`/`defaultSort` now honoured inside wrapper table layouts
- **Migration for all above:** use [migrate-to-next-alpha.md](./migrate-to-next-alpha) with an AI assistant

---

## 0.0.1-alpha.82 (2026-10-08)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.81 (2026-10-07)

### 🚀 Features

- **cli:** crouton db flow ([#177](https://github.com/GhentCDH/crouton/pull/177))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.80 (2026-10-07)

### 🚀 Features

- update status view ([#174](https://github.com/GhentCDH/crouton/pull/174))
- **crouton-api:** add CRUD E2E test suite with Testcontainers ([#173](https://github.com/GhentCDH/crouton/pull/173))

### 🩹 Fixes

- form-def.schema ([1255ce6](https://github.com/GhentCDH/crouton/commit/1255ce6))
- table actions ([#175](https://github.com/GhentCDH/crouton/pull/175))
- **crouton-api:** use resolveTableActions for tableActions in buildViewsPayload ([#169](https://github.com/GhentCDH/crouton/pull/169))
- **crouton-api:** use __filename check for IS_ESM instead of import.meta ([#171](https://github.com/GhentCDH/crouton/pull/171))
- **crouton-api:** move _count into include instead of top-level findM… ([#170](https://github.com/GhentCDH/crouton/pull/170))
- **enum-registry:** resolve enumsFile relative to configDir and propa… ([#172](https://github.com/GhentCDH/crouton/pull/172))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.79 (2026-10-06)

### 🚀 Features

- make layout available in the frontend ([#167](https://github.com/GhentCDH/crouton/pull/167))
- unique async validation ([#165](https://github.com/GhentCDH/crouton/pull/165))
- **crouton-core,crouton-api:** fixture-driven tests for parseSchema ([#166](https://github.com/GhentCDH/crouton/pull/166))
- **crouton-core,docs:** generate field-input option docs from Zod .m… ([#168](https://github.com/GhentCDH/crouton/pull/168))

### 🩹 Fixes

- **crouton-forms-vue:** revalidate form after autocomplete selection ([3ade783](https://github.com/GhentCDH/crouton/commit/3ade783))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.78 (2026-10-01)

### 🩹 Fixes

- create form ([a442174](https://github.com/GhentCDH/crouton/commit/a442174))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.77 (2026-10-01)

### 🚀 Features

- **crouton-core:** type-safe fieldInput registry with per-type Zod schemas and $schema stamping ([#144](https://github.com/GhentCDH/crouton/pull/144))
- **crouton-vue:** redesign status page with issues-first layout ([#161](https://github.com/GhentCDH/crouton/pull/161))

### 🩹 Fixes

- **codegen:** load .env from schema dir so --prefix datasources are found ([#160](https://github.com/GhentCDH/crouton/pull/160))
- **codegen:** fix ESM barrel files after zod-prisma-types generation ([#159](https://github.com/GhentCDH/crouton/pull/159))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.76 (2026-09-29)

### 🚀 Features

- support resource in autocomplete ([e08352a](https://github.com/GhentCDH/crouton/commit/e08352a))
- add annotation-editor adapter ([7f6cdd8](https://github.com/GhentCDH/crouton/commit/7f6cdd8))

### 🩹 Fixes

- add repository url to package.json ([0be2d86](https://github.com/GhentCDH/crouton/commit/0be2d86))
- hiddenInForm columns must not appear in form JSON schema ([#158](https://github.com/GhentCDH/crouton/pull/158))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.75 (2026-09-23)

### 🩹 Fixes

- optional ([cfad8a9](https://github.com/GhentCDH/crouton/commit/cfad8a9))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.74 (2026-09-23)

### 🩹 Fixes

- publish crouton prisma ([60e0053](https://github.com/GhentCDH/crouton/commit/60e0053))
- publish crouton prisma ([babb906](https://github.com/GhentCDH/crouton/commit/babb906))
- **crouton-core:** normalize JSON Schema fragment shorthands in colum… ([#157](https://github.com/GhentCDH/crouton/pull/157))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.73 (2026-09-22)

### 🩹 Fixes

- no close on invalid form ([#155](https://github.com/GhentCDH/crouton/pull/155))
- docs resourcejson validator ([a1a0ac9](https://github.com/GhentCDH/crouton/commit/a1a0ac9))
- build ([da4c6d0](https://github.com/GhentCDH/crouton/commit/da4c6d0))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.72 (2026-09-22)

### 🩹 Fixes

- no close on invalid form ([#155](https://github.com/GhentCDH/crouton/pull/155))
- docs resourcejson validator ([a1a0ac9](https://github.com/GhentCDH/crouton/commit/a1a0ac9))
- build ([da4c6d0](https://github.com/GhentCDH/crouton/commit/da4c6d0))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.71 (2026-09-22)

### 🩹 Fixes

- no close on invalid form ([#155](https://github.com/GhentCDH/crouton/pull/155))
- docs resourcejson validator ([a1a0ac9](https://github.com/GhentCDH/crouton/commit/a1a0ac9))
- build ([da4c6d0](https://github.com/GhentCDH/crouton/commit/da4c6d0))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.70 (2026-09-21)

### 🩹 Fixes

- **crouton-forms-vue:** match nullable scalar types in schemaTypeIs ([#153](https://github.com/GhentCDH/crouton/pull/153))
- **crouton-forms-vue:** match integer renderer for nullable anyOf integer schema ([#154](https://github.com/GhentCDH/crouton/pull/154))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.69 (2026-09-21)

### 🚀 Features

- **crouton-core,crouton-api:** default emitObject and displayKey for… ([#147](https://github.com/GhentCDH/crouton/pull/147))
- **crouton-forms-vue:** move CroutonForm logic and add FormDebug component ([#149](https://github.com/GhentCDH/crouton/pull/149))
- **crouton-forms-vue,crouton-vue:** move FormDebug into FormComponent ([#152](https://github.com/GhentCDH/crouton/pull/152))
- **crouton-prisma:** add crouton-prisma generator, replace zod-prism… ([#148](https://github.com/GhentCDH/crouton/pull/148))
- **docs:** add live resource.json validator page ([#150](https://github.com/GhentCDH/crouton/pull/150))

### 🩹 Fixes

- click area button ([#143](https://github.com/GhentCDH/crouton/pull/143))
- **crouton-api:** derive childModel from linked resource.json model f… ([#142](https://github.com/GhentCDH/crouton/pull/142))
- **crouton-api,crouton-forms-vue:** ESM loader for .ts files and nullable date rendering ([#151](https://github.com/GhentCDH/crouton/pull/151))
- **crouton-core:** render number/integer columns with correct control… ([#141](https://github.com/GhentCDH/crouton/pull/141))
- **crouton-core:** use date/dateTime control format for date columns ([#145](https://github.com/GhentCDH/crouton/pull/145))
- **nx:** add build targetDefault dependsOn ^build for correct task ordering ([9990497](https://github.com/GhentCDH/crouton/commit/9990497))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.68 (2026-09-21)

### 🩹 Fixes

- **crouton-vue:** bundle internal workspace packages instead of marking as external ([f9dc573](https://github.com/GhentCDH/crouton/commit/f9dc573))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.67 (2026-09-21)

### 🩹 Fixes

- crouton vue ts errors ([#138](https://github.com/GhentCDH/crouton/pull/138))
- crouton vue ts errors 2 ([#139](https://github.com/GhentCDH/crouton/pull/139))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.66 (2026-09-21)

### 🩹 Fixes

- crouton vue ts errors ([#138](https://github.com/GhentCDH/crouton/pull/138))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.64 (2026-09-18)

### 🩹 Fixes

- crouton vue ts errors ([#138](https://github.com/GhentCDH/crouton/pull/138))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.63 (2026-09-18)

### 🚀 Features

- **examples:** seed in-memory SQLite on backend startup ([#135](https://github.com/GhentCDH/crouton/pull/135))

### 🩹 Fixes

- **crouton-vue:** add missing externals to rolldown config ([8fee992](https://github.com/GhentCDH/crouton/commit/8fee992))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.62 (2026-09-18)

### 🚀 Features

- disable browser cache ([#134](https://github.com/GhentCDH/crouton/pull/134))
- **examples:** add book-collection demo app ([#133](https://github.com/GhentCDH/crouton/pull/133))

### 🩹 Fixes

- demo app ([1fe06bd](https://github.com/GhentCDH/crouton/commit/1fe06bd))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.61 (2026-09-18)

### 🚀 Features

- defaults contract ([#132](https://github.com/GhentCDH/crouton/pull/132))

### 🩹 Fixes

- **crouton-vue:** default showErrors to false ([b7d4332](https://github.com/GhentCDH/crouton/commit/b7d4332))
- **crouton-vue:** export DatePicker from crouton-forms-vue re-export ([c31a8d9](https://github.com/GhentCDH/crouton/commit/c31a8d9))
- **table:** fix search and filter inputs never firing due to inheritAttrs:false ([93c3c6e](https://github.com/GhentCDH/crouton/commit/93c3c6e))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.60 (2026-09-17)

### 🚀 Features

- expose datepicker ([8b7e7a2](https://github.com/GhentCDH/crouton/commit/8b7e7a2))
- dynamic default value tokens for fieldInput ([#129](https://github.com/GhentCDH/crouton/pull/129))
- **crouton-vue:** add global showErrors and debugValue config to CroutonPlugin ([#130](https://github.com/GhentCDH/crouton/pull/130))

### 🩹 Fixes

- **table:** clear button and undefined filter values in toolbar search ([#131](https://github.com/GhentCDH/crouton/pull/131))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.59 (2026-09-16)

### 🚀 Features

- **crouton-api:** add beforeFindAll and afterFindAll resource hooks ([#128](https://github.com/GhentCDH/crouton/pull/128))

### 🩹 Fixes

- validation pipe ([adb31ee](https://github.com/GhentCDH/crouton/commit/adb31ee))
- **codegen:** replace prisma db pull with contract infer for Prisma 7 ([788afe6](https://github.com/GhentCDH/crouton/commit/788afe6))
- **codegen:** load .env in crouton, remove dotenv import from config template ([b635eab](https://github.com/GhentCDH/crouton/commit/b635eab))
- **codegen:** resolve local prisma binary to avoid npx version mismatch ([00625d1](https://github.com/GhentCDH/crouton/commit/00625d1))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.58 (2026-09-16)

### 🩹 Fixes

- Add `prisma-case-format` as a real dependency; resolve bin via `createRequire` to avoid silent ad-hoc npx download failures that left schemas in snake_case ([#127](https://github.com/GhentCDH/crouton/pull/127))
- **cli:** resolve project scope from root only, not workspace parent ([#126](https://github.com/GhentCDH/crouton/pull/126))
- **core:** detect Decimal instanceof when custom message is present ([#125](https://github.com/GhentCDH/crouton/pull/125))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.57 (2026-09-16)

### 🚀 Features

- beautify buttons ([fd19c2d](https://github.com/GhentCDH/crouton/commit/fd19c2d))

### 🩹 Fixes

- **api:** coerce inbound number/string to Prisma.Decimal in ZodValida… ([#124](https://github.com/GhentCDH/crouton/pull/124))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.56 (2026-09-16)

### 🚀 Features

- **forms:** add toggle control type ([#123](https://github.com/GhentCDH/crouton/pull/123))

### 🩹 Fixes

- **api:** coerce inbound number/string to Prisma.Decimal in ZodValidationPipe
- **api:** serialize Prisma Decimal fields as numbers in JSON responses ([#121](https://github.com/GhentCDH/crouton/pull/121))
- **api:** propagate display field from child resource.json in buildSubResources ([#122](https://github.com/GhentCDH/crouton/pull/122))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.55 (2026-09-15)

### 🚀 Features

- remove upsert operation ([#113](https://github.com/GhentCDH/crouton/pull/113))
- layout section ([#103](https://github.com/GhentCDH/crouton/pull/103))
- encodeURIComponent on ids ([bcb5e4c](https://github.com/GhentCDH/crouton/commit/bcb5e4c))
- expose form message ([#119](https://github.com/GhentCDH/crouton/pull/119))
- **core:** build json_schema from column types when no schema.ts is present ([#115](https://github.com/GhentCDH/crouton/pull/115))
- **crouton-vue:** remove idType from FormDefResponse schema ([#114](https://github.com/GhentCDH/crouton/pull/114))

### 🩹 Fixes

- build ([56979af](https://github.com/GhentCDH/crouton/commit/56979af))
- valid when no data is avalable ([88742ac](https://github.com/GhentCDH/crouton/commit/88742ac))
- **crouton-api,crouton-core:** propagate display field through sub-resource schemas ([#117](https://github.com/GhentCDH/crouton/pull/117))
- **crouton-vue:** declare vee-validate as a dependency ([b53f331](https://github.com/GhentCDH/crouton/commit/b53f331))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.54 (2026-09-09)

### 🚀 Features

- external-route operations — proxy a resource op to an external api ([#111](https://github.com/GhentCDH/crouton/pull/111))
- custom adapter ([#110](https://github.com/GhentCDH/crouton/pull/110))

### 🩹 Fixes

- external op uri not used in API payload; rename route→uri ([#112](https://github.com/GhentCDH/crouton/pull/112))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.53 (2026-09-09)

### 🚀 Features

- export parseschema from crouton-vue ([9bb8667](https://github.com/GhentCDH/crouton/commit/9bb8667))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.52 (2026-09-09)

### 🚀 Features

- type safety on resource config ([a6506d7](https://github.com/GhentCDH/crouton/commit/a6506d7))
- type safety on resource config ([5103c75](https://github.com/GhentCDH/crouton/commit/5103c75))
- **crouton-api:** add parseSchema — compile resource schema without … ([#108](https://github.com/GhentCDH/crouton/pull/108))

### 🩹 Fixes

- tests ([51956d9](https://github.com/GhentCDH/crouton/commit/51956d9))
- **crouton-api:** use config.id ?? config.route for payload id field ([#107](https://github.com/GhentCDH/crouton/pull/107))
- **crouton-core:** flatten resource extensions to top level ([#105](https://github.com/GhentCDH/crouton/pull/105))
- **crouton-core:** return empty table view for columnless resources ([#106](https://github.com/GhentCDH/crouton/pull/106))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.51 (2026-09-04)

### 🚀 Features

- crouton api controller prefix ([#100](https://github.com/GhentCDH/crouton/pull/100))
- crouton core auto kind ([#102](https://github.com/GhentCDH/crouton/pull/102))
- resource.json extension registry ([#101](https://github.com/GhentCDH/crouton/pull/101))
- **crouton-vue:** add tableComponent prop to ResourceTable ([#99](https://github.com/GhentCDH/crouton/pull/99))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Sonnet 4.6

## 0.0.1-alpha.50 (2026-09-02)

### 🩹 Fixes

- exports ([c1b304d](https://github.com/GhentCDH/crouton/commit/c1b304d))
- relase ([44dbed8](https://github.com/GhentCDH/crouton/commit/44dbed8))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.49 (2026-09-02)

### 🚀 Features

- add annotations ([be909e0](https://github.com/GhentCDH/crouton/commit/be909e0))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.48 (2026-09-01)

### 🚀 Features

- add annotations ([5eed61d](https://github.com/GhentCDH/crouton/commit/5eed61d))

### 🩹 Fixes

- inline form ([b5e8f6f](https://github.com/GhentCDH/crouton/commit/b5e8f6f))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.47 (2026-09-01)

### 🚀 Features

- **codegen:** render relations as autocomplete (manyToOne) or table (oneToMany) ([#96](https://github.com/GhentCDH/crouton/pull/96))

### 🩹 Fixes

- smaller issues ([#97](https://github.com/GhentCDH/crouton/pull/97))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.46 (2026-08-31)

### 🚀 Features

- security ([#92](https://github.com/GhentCDH/crouton/pull/92))

### 🩹 Fixes

- circulair dependency ([#93](https://github.com/GhentCDH/crouton/pull/93))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.45 (2026-08-31)

### 🚀 Features

- security ([#92](https://github.com/GhentCDH/crouton/pull/92))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.44 (2026-08-31)

### 🚀 Features

- only init crouton on first usage ([#90](https://github.com/GhentCDH/crouton/pull/90))
- security ([#91](https://github.com/GhentCDH/crouton/pull/91))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.43 (2026-08-31)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.42 (2026-08-27)

### 🩹 Fixes

- release ([d683ad7](https://github.com/GhentCDH/crouton/commit/d683ad7))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.41 (2026-08-27)

### 🚀 Features

- add i18n ([#86](https://github.com/GhentCDH/crouton/pull/86))
- use crouton form instead of autosaveform ([#87](https://github.com/GhentCDH/crouton/pull/87))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.40 (2026-08-24)

### 🚀 Features

- update docs & update ui autosave ([#83](https://github.com/GhentCDH/crouton/pull/83))
- **api:** auto-derive includes for manyToOne relations in sub-resources ([#80](https://github.com/GhentCDH/crouton/pull/80))
- **codegen:** include relations by default; hide the reverse side of a relation by default ([#75](https://github.com/GhentCDH/crouton/pull/75))
- **forms-vue:** add date control with daisyUI datepicker ([#77](https://github.com/GhentCDH/crouton/pull/77))

### 🩹 Fixes

- preserve prisma relation writes in hooks ([#79](https://github.com/GhentCDH/crouton/pull/79))
- hide errors on new form ([#84](https://github.com/GhentCDH/crouton/pull/84))
- hide errors on new form ([#85](https://github.com/GhentCDH/crouton/pull/85))
- **autocomplete:** resolve stored id back to its label on edit ([#82](https://github.com/GhentCDH/crouton/pull/82))
- **core:** map Prisma Decimal, BigInt, and Buffer to correct JSON schema types ([#76](https://github.com/GhentCDH/crouton/pull/76))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.39 (2026-08-14)

### 🚀 Features

- support default values ([#71](https://github.com/GhentCDH/crouton/pull/71))
- show enums on status page ([#73](https://github.com/GhentCDH/crouton/pull/73))
- **cli:** default new resources to non-draft; drop redundant relation fieldInput.type ([#72](https://github.com/GhentCDH/crouton/pull/72))

### 🩹 Fixes

- **vue:** unwrap isDev ComputedRef in templates ([#74](https://github.com/GhentCDH/crouton/pull/74))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.38 (2026-08-13)

### 🚀 Features

- draft & menu visibility endpoints + frontend controls ([#69](https://github.com/GhentCDH/crouton/pull/69))
- **api:** honor sort and relation override on auto-included findOne … ([#66](https://github.com/GhentCDH/crouton/pull/66))
- **canvas:** edit field options from visual canvas via right sidebar ([#65](https://github.com/GhentCDH/crouton/pull/65))

### 🩹 Fixes

- resource schemas ([#67](https://github.com/GhentCDH/crouton/pull/67))
- deps ([#68](https://github.com/GhentCDH/crouton/pull/68))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.37 (2026-08-10)

### 🚀 Features

- update CroutonPlugin for initialization ([#53](https://github.com/GhentCDH/crouton/pull/53))
- add custom format renderer for field-level custom components ([#54](https://github.com/GhentCDH/crouton/pull/54))
- relation table renderer ([#55](https://github.com/GhentCDH/crouton/pull/55))
- support custom components in table cells ([#56](https://github.com/GhentCDH/crouton/pull/56))
- resource json editor component ([#57](https://github.com/GhentCDH/crouton/pull/57))
- relation table ([#59](https://github.com/GhentCDH/crouton/pull/59))
- expose buildviews ([867934b](https://github.com/GhentCDH/crouton/commit/867934b))
- table view canvas ([#64](https://github.com/GhentCDH/crouton/pull/64))
- **cli:** normalize schema naming ([#61](https://github.com/GhentCDH/crouton/pull/61))
- **crouton-editor-vue:** live drag-and-drop form canvas ([#58](https://github.com/GhentCDH/crouton/pull/58))
- **resource:** version resource.json with auto-migration, JSON schema & draft flag ([#60](https://github.com/GhentCDH/crouton/pull/60))

### 🩹 Fixes

- multiple http request on edit ([#49](https://github.com/GhentCDH/crouton/pull/49))
- auto-save PATCH sends only changed fields instead of full form ([#50](https://github.com/GhentCDH/crouton/pull/50))
- resolve broken relation control mapping for sub-resources ([#51](https://github.com/GhentCDH/crouton/pull/51))
- redirect to main route ([#52](https://github.com/GhentCDH/crouton/pull/52))
- order sections by sectionOrder to work findOne ([eed0148](https://github.com/GhentCDH/crouton/commit/eed0148))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.36 (2026-08-04)

### 🚀 Features

- status page ([#45](https://github.com/GhentCDH/crouton/pull/45))
- add fieldView/fieldTable column variants ([#46](https://github.com/GhentCDH/crouton/pull/46))
- **crouton-core:** configure package for npm publishing ([#43](https://github.com/GhentCDH/crouton/pull/43))

### 🩹 Fixes

- patch request ([697ea16](https://github.com/GhentCDH/crouton/commit/697ea16))
- **cli:** add generated workspace deps to frontend and backend apps ([#41](https://github.com/GhentCDH/crouton/pull/41))
- **create-crouton:** use getRuntimeConfig for API_URL in frontend template ([e1fd0d9](https://github.com/GhentCDH/crouton/commit/e1fd0d9))
- **crouton-api:** include manyToOne relations and config.include ([#42](https://github.com/GhentCDH/crouton/pull/42))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6
- Claude Opus 4.8

## 0.0.1-alpha.35 (2026-07-17)

### 🚀 Features

- relation autocomplete as normal autocomplete ([e9cd67c](https://github.com/GhentCDH/crouton/commit/e9cd67c))
- **cli:** run prisma-case-format after db pull for PascalCase
  models ([0d0ac8f](https://github.com/GhentCDH/crouton/commit/0d0ac8f))

### 🩹 Fixes

- **crouton-vue:** react to query param changes in page display
  mode ([1df4b00](https://github.com/GhentCDH/crouton/commit/1df4b00))

### ❤️ Thank You

- Bo Vandersteene
- Claude Opus 4.6

## 0.0.1-alpha.33 (2026-07-16)

### 🩹 Fixes

- resource table and display ([1a40029](https://github.com/GhentCDH/crouton/commit/1a40029))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.32 (2026-07-16)

### 🚀 Features

- add separate PUT /:id and PATCH /:id support for CRUD resources ([#40](https://github.com/GhentCDH/crouton/pull/40))

### 🩹 Fixes

- **crouton-api:** exclude manyToOne relations from _count in
  findAll ([31d0c32](https://github.com/GhentCDH/crouton/commit/31d0c32))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.31 (2026-07-16)

### 🚀 Features

- **crouton-cli:** use right package versions ([8146f3a](https://github.com/GhentCDH/crouton/commit/8146f3a))

### 🩹 Fixes

- **crouton-api:** fix display mode ([8c78375](https://github.com/GhentCDH/crouton/commit/8c78375))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.30 (2026-07-16)

### 🚀 Features

- default height for app.vue ([e34b27c](https://github.com/GhentCDH/crouton/commit/e34b27c))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.29 (2026-07-16)

### 🚀 Features

- config.json ([4e71d4c](https://github.com/GhentCDH/crouton/commit/4e71d4c))
- **crouton-cli:** init db dev ([edbe5e8](https://github.com/GhentCDH/crouton/commit/edbe5e8))

### 🩹 Fixes

- building crouton-api ([0f7a0ad](https://github.com/GhentCDH/crouton/commit/0f7a0ad))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.28 (2026-07-15)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.27 (2026-07-15)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.26 (2026-07-10)

### 🚀 Features

- **create-crouton:** add --prefix option for Nx subfolder
  layout ([9c49ef6](https://github.com/GhentCDH/crouton/commit/9c49ef6))

### 🩹 Fixes

- warning on displayvalue ([f8a8162](https://github.com/GhentCDH/crouton/commit/f8a8162))
- **create-crouton:** remove crouton-core dep, add database URL
  prompt ([fab1ea8](https://github.com/GhentCDH/crouton/commit/fab1ea8))

### ❤️ Thank You

- Bo Vandersteene
- Claude Opus 4.6

## 0.0.1-alpha.25 (2026-07-10)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.24 (2026-07-10)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.23 (2026-07-10)

### 🩹 Fixes

- publish CLI packages from dist directory ([1dad20f](https://github.com/GhentCDH/crouton/commit/1dad20f))

### ❤️ Thank You

- Bo Vandersteene
- Claude Opus 4.6

## 0.0.1-alpha.22 (2026-07-09)

### 🩹 Fixes

- scope create-crouton and add-crouton under @ghentcdh ([d41a9a3](https://github.com/GhentCDH/crouton/commit/d41a9a3))
- styling ([ed56c0e](https://github.com/GhentCDH/crouton/commit/ed56c0e))

### ❤️ Thank You

- Bo Vandersteene
- Claude Opus 4.6

## 0.0.1-alpha.21 (2026-07-09)

### 🚀 Features

- add create-crouton and add-crouton CLI tools ([#36](https://github.com/GhentCDH/crouton/pull/36))

### 🩹 Fixes

- add BigInt ([#37](https://github.com/GhentCDH/crouton/pull/37))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene
- Claude Opus 4.6

## 0.0.1-alpha.20 (2026-06-30)

### 🩹 Fixes

- dropNullableFromRfequired ([ddae67c](https://github.com/GhentCDH/crouton/commit/ddae67c))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.19 (2026-06-30)

### 🩹 Fixes

- relation errors ([#34](https://github.com/GhentCDH/crouton/pull/34))

### ❤️ Thank You

- Bo Vandersteene @bovandersteene

## 0.0.1-alpha.18 (2026-06-30)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.17 (2026-06-29)

### 🩹 Fixes

- relation requirements ([15d0cfd](https://github.com/GhentCDH/crouton/commit/15d0cfd))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.16 (2026-06-29)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.15 (2026-06-29)

### 🩹 Fixes

- styling ([a36c41d](https://github.com/GhentCDH/crouton/commit/a36c41d))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.14 (2026-06-26)

### 🩹 Fixes

- styling error ([65921b0](https://github.com/GhentCDH/crouton/commit/65921b0))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.13 (2026-06-26)

### 🩹 Fixes

- cjs error ([98409f1](https://github.com/GhentCDH/crouton/commit/98409f1))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.12 (2026-06-26)

### 🩹 Fixes

- build + linking of the style.css ([c8eaf36](https://github.com/GhentCDH/crouton/commit/c8eaf36))

### ❤️ Thank You

- Bo Vandersteene

## 0.0.1-alpha.11 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.10 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.9 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.8 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.7 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.6 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.5 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.4 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.3 (2026-06-24)

This was a version bump only, there were no code changes.

## 0.0.1-alpha.2 (2026-06-24)

This was a version bump only, there were no code changes.
