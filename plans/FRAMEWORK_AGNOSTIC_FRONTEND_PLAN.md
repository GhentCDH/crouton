# Framework-agnostic frontend runtime (Vue today, Angular next)

| | |
|---|---|
| **Status** | 📝 Planned (decisions confirmed 2026-12-03) |
| **Scope** | End-user runtime only: admin shell, resource table/form/view, controls (autocomplete, select, date, …), dispatch, i18n |
| **Out of scope** | `crouton-editor-vue`, resource-json editor, dev-tools, status page, new builder (#644) — stay Vue-only |
| **Last updated** | 2026-12-03 |

## Goal

Make the end-user runtime framework-free, so Vue and Angular (or plain HTML) all use the same logic **and the
same components**. Vue/Angular packages become thin bindings: app install, router, DI, and a wrapper per
element for two-way binding.

This is realistic because the frontend only interprets the backend payload: `/schemas` returns JSON
Schema + UI schema, and dispatch runs on `@jsonforms/core` testers, which don't depend on any framework.
`@jsonforms/vue` is not used. The current `Dispatch.vue` is ~70 lines.

## Decisions

| Topic | Decision |
|---|---|
| Logic location | Internal lib `libs/frontend-core` → `@crouton/frontend-core` (same pattern as `@crouton/i18n`, `@crouton/auth`): `"private": true`, aliased in `tsconfig.base.json`, **bundled into** the published packages. Not exposed as its own public API |
| Components | Standard **custom elements** (web components) in a second internal lib `libs/elements` → `@crouton/elements`. Controls, layouts, table, dispatch, modal, toast |
| Publishing | Unpublished. No release strategy needed |
| Route | **Hybrid**: elements are introduced one at a time *inside* the existing Vue packages (Vue keeps working throughout); Angular gets a thin binding package on top of the same elements |
| Validation | **Zod** in core; form state lives in core (vee-validate is phased out) |
| Element prefix | `crouton-` (`<crouton-autocomplete>`, `<crouton-form>`, events `crouton-change`, …) |
| Angular | **Signals-first** binding: signal `input()`, `model()` for two-way, `output()`, store → `signal`, zoneless-compatible. Minimum Angular 17.2 |
| Tests | **Every component has a test before it is rewritten**, and the same test must pass on the rewritten element, the Vue wrapper and the Angular binding |

## Layers

```
crouton-core              (exists) shared FE/BE: schemas, types, compile — unchanged
libs/frontend-core        @crouton/frontend-core — pure TS, no DOM rendering
  ├─ ports/               HttpClient, Notifier, ModalOpener, Confirm, QueryPort (URL), Storage
  ├─ store/               createStore<T>() — get / set / subscribe
  ├─ api/                 resourceApi, CrudRepository, pagination, csv
  ├─ definition/          /_app/layout + /schemas fetch & cache, sidebar, runtime config
  ├─ resource/            resource controller (list/page/sort/filter/select/CRUD), action descriptors
  ├─ form/                form controller (values, touched, dirty, Zod errors), auto-save, unique check,
  │                       option fetch/search, label hydration, date model, display values, error messages
  ├─ dispatch/            testers + RendererRegistry (tester → renderer factory)
  └─ i18n/                language store, t(), ui-defaults, localize-definition
libs/elements             @crouton/elements — custom elements, light DOM, Tailwind/daisyUI theme
  ├─ ui/                  <crouton-button> <crouton-autocomplete> <crouton-select> <crouton-multiselect> <crouton-date> <crouton-modal> <crouton-toast> …
  ├─ controls/            <crouton-control-string> … one per ControlType, read-only variants
  ├─ form/                <crouton-form> = dispatch: walks the UI schema, asks the registry, creates elements
  ├─ table/               <crouton-table>, filter row, column menu
  └─ resource/            <crouton-resource uri="…"> (table + form/view + actions)
libs/auth                 (exists) framework-free → reused as-is
crouton-vue / -forms-vue / -ui-vue   Vue bindings: plugin, router, provide/inject, v-model wrappers, custom Vue renderers
crouton-angular (new)     Angular bindings: providers, router, DI tokens, ControlValueAccessor wrappers, custom Angular renderers
```

Lint guards: `libs/frontend-core` may not import `vue`, `vue-router`, `vee-validate`, `axios`, or the DOM-rendering
lib. `libs/elements` may not import `vue`/`@angular/*`. Nx tags: only frontend packages may depend on either lib;
backend packages must not.

## How pure-JS components and dispatch work

**Elements.** Each control is a custom element with properties in and events out:

```ts
el.value = 'x'; el.options = {...}; el.errors = ['Required'];
el.addEventListener('crouton-change', (e) => e.detail.value);
```

- Light DOM (no shadow root), so the shared Tailwind/daisyUI CSS applies, same as today.
- Form-associated (`ElementInternals`), so the controls also work in a plain `<form>`.
- Logic comes from `@crouton/frontend-core`. For example, `<crouton-autocomplete>` = option fetch/search + highlight
  + `anchorPosition.ts` (already pure) + keyboard handling.
- Markdown: `@tiptap/core` is vanilla, so `<crouton-markdown>` drops the `@tiptap/vue-3` dependency.

**Dispatch.** `<crouton-form>` gets `schema`, `uischema` and a form controller. For each UI-schema node it asks
`RendererRegistry` (ranked `@jsonforms/core` testers) for a **renderer factory**:

```ts
type RendererFactory = (host: HTMLElement, props: ControlProps) => { update(p: ControlProps): void; destroy(): void };
```

- Built-in renderers create a crouton element.
- **Custom renderers** (custom cells, custom components, custom formats written by apps) are also just factories.
  `crouton-vue` provides `vueRenderer(MyComponent)`, which mounts a Vue app/component into `host`;
  `crouton-angular` provides `angularRenderer(MyComponent)` with `createComponent` + `hostElement`.
  This lets apps keep writing custom renderers in their own framework.

**Bindings.** Thin, and partly generated from one element manifest:
- Vue: `<CrAutocomplete v-model>` → sets `value`, listens to `crouton-change`. Store → `shallowRef`.
- Angular: `CrAutocompleteDirective` implementing `ControlValueAccessor`. Store → `signal`.

## What goes where

### `@crouton/frontend-core` — pure logic

| Area | Files today | Notes |
|---|---|---|
| HTTP contract | `forms-vue/http-client.ts`, `forms-vue/repository/CrudRepository.ts`, `vue/composables/useApi.ts` | Drop the `axios` type, use the `HttpClient` port |
| Resource API | `vue/resource/resource.api.ts`, `uri.utils.ts`, `utils/PageService.ts`, `utils/request.ts` | Already pure |
| Pagination / CSV | `vue/utils/paginatedRequestService.ts`, `vue/csv/csv.ts` | `ref/computed` → store |
| Definitions | `vue/composables/resource-definition.ts`, `sidebar.ts`, `runtime.config.ts`, layout fetch in `useCrouton.ts` | Cache per URI |
| Resource controller | `vue/resource/useResources.ts`, `resource.ts`, `resource.edit-requires.ts`, `resource-modal.ts`, `resource.types.ts` | Largest piece; `reactive` → store |
| URL ↔ table state | `useResourceQuerySync.ts` | serialize/parse pure; router behind `QueryPort` |
| Actions | `vue/resource/resource.actions.ts` | Return descriptors with keys (`'form-modal' \| 'form-page'`), not components |
| Form controller | `forms-vue/composables/useFormLogic.ts`, `useCroutonFormLogic.ts`, `useFormEvents.ts` | Replaces vee-validate: values, touched, dirty, Zod errors |
| Auto-save / unique | `useAutoSave.ts`, `useFormAutoSave.ts`, `useUniqueValidator.ts` | Debounce + delta are already pure |
| Options / search | `useFetchOption.ts`, `useSelectOptions.ts`, `ui-vue/.../useOptions.ts`, `useSearch.ts`, `highlight.ts` | |
| Label hydration | `useAutocompleteDisplayValue.ts` | |
| Values & dates | pure parts of `useReadonlyBinding.ts`, `formatDate.ts`, `useDateModel.ts`, `errorMessages.ts`, `scope.ts`, `colspan.ts`, `field-option.ts` | Mostly already pure |
| Dispatch | `testers/tester.ts`, `testers/jsonforms-testers.ts`, `forms/renderers/registry.ts` | Generic `RendererRegistry<RendererFactory>` |
| Validation | vee-validate today | Zod schema built from the form definition → `errors: Record<path, string[]>` with i18n messages |
| i18n | `useLanguage.ts`, `localize-definition.ts`, `ui-defaults.ts` | Language header becomes an HttpClient interceptor |

### `@crouton/elements` — components (today's `.vue` files, ~125)

| From | To |
|---|---|
| `crouton-ui-vue` widgets (39): button, alert, card, collapse, drawer, menu, modal, toast, tree, shell, select/autocomplete/multiselect, form inputs, markdown | `ui/` elements |
| `crouton-forms-vue` control renderers (14) + read-only values + layouts (group, collapse, read-only) + array | `controls/`, `form/` |
| `Dispatch.vue`, `FormComponent.vue`, `CroutonForm.vue`, `FormModal.vue`, `ViewModal.vue` | `<crouton-form>`, `<crouton-form-modal>` |
| `TableComponent.vue`, `TableToolbar.vue`, filter, `ColumnMenu.vue`, cells | `<crouton-table>` |
| `ResourceView`, `ResourceTable(Content)`, `TabsLayout`, `TableWrapperLayout`, relation components | `<crouton-resource>`, `<crouton-relation-*>` |
| `ui-vue/testing/*Harness.ts`, `*.variants.ts` | Contract tests: run once against the elements; the bindings only get smoke tests |

### Stays per framework (bindings)

| Area | Why |
|---|---|
| `CroutonPlugin` / app install, `router.ts`, route pages (`AdminView`, `RedirectView`, `LoginView`) | Router + app lifecycle |
| `provide/inject` (`useRendererProvider`, `useHttpClient`, `useModalOpener`, `useUiTranslator`) | DI → Angular `InjectionToken`s |
| v-model / `ControlValueAccessor` wrappers | Two-way binding conventions |
| `vueRenderer()` / `angularRenderer()` | Mount app-written custom components into a dispatch host |
| `computedAsync.ts`, store ↔ ref/signal bridge | Reactivity glue |
| `libs/auth-vue` / new `libs/auth-angular` | Guards, route integration |

### Not touched (Vue-only)

`crouton-editor-vue`, `ResourceSchemaEditor.vue`, `dev-tools/`, `status/`, `forms/debug/`. The editor's live preview
just renders `<crouton-form>` via the Vue binding.

## Element authoring: Lit vs vanilla

| | Lit (~5 kB) | Vanilla `HTMLElement` |
|---|---|---|
| Templates / updates | Declarative `html```, efficient re-render | Hand-written DOM patching |
| Reactive props | `@property` | Manual getters/setters |
| Deps | +1 small runtime dep | None |
| Fit for ~125 components | Good | Laborious, more bugs |

Recommendation: **Lit**, with light DOM (`createRenderRoot() { return this; }`).

## Angular binding (signals)

```ts
@Directive({ selector: 'crouton-autocomplete', providers: [croutonValueAccessor(CroutonAutocomplete)] })
export class CroutonAutocomplete {
  value = model<unknown>();            // [(value)] two-way, signal-based
  options = input<AutocompleteOptions>();
  errors = input<string[]>([]);
  changed = output<unknown>();
  // effect(): pushes signal values onto the element; listens to `crouton-change` → value.set()
}
```

- `fromStore(store)` → read-only `Signal<T>` (subscribes, unsubscribes via `DestroyRef`). Controllers are exposed as
  signals: `resource.rows()`, `resource.page()`, `form.errors()`.
- `ControlValueAccessor` stays as an extra, so Reactive/Template forms also work. Signal forms can be added once they are stable.
- Zoneless: elements emit DOM events and bindings write to signals, with no reliance on zone.js change detection.
- Directive wrappers + typings are generated from the element manifest (same source as the Vue wrappers).

## Test strategy: before and after the rewrite

Today there are vitest browser-mode specs + screenshots for 13 of 14 control renderers
(`crouton-forms-vue/.../*.browser.spec.ts`, `__screenshots__/`), but only 3 specs in `crouton-ui-vue` and few for the
table, layouts, dispatch and resource components. So the first step for every component is to **add the missing test**.

**Rule per component (PR gate):**

1. **Before:** write or extend a spec against the *current Vue component*. It must be green, and its screenshot is the baseline.
2. **Rewrite:** build the `<crouton-*>` element.
3. **After:** the *same spec* runs against the element, the Vue wrapper and (once it exists) the Angular binding, with no
   assertion changes and the screenshot diff within tolerance. Any behaviour difference has to be justified in the PR.

**How one spec runs against several implementations:**

- Specs are written against the DOM via the existing harnesses (`ui-vue/testing/*Harness.ts`, already DOM-based) and the
  data-driven `*.variants.ts` files, never against framework internals.
- A `mount` port per implementation: `mountVue(Component, props)`, `mountElement('crouton-x', props)`,
  `mountAngular(Directive, inputs)`. Each spec runs once per target with `describe.each(targets)`.
- Runner: vitest browser mode (`@vitest/browser-playwright`, already in use) for components; plain vitest for core logic.
- Shared specs live in `libs/elements/src/**/__contract__/`; the Vue/Angular packages import them with their own `mount`.

**Coverage per layer:**

| Layer | Test type | Before rewrite | After rewrite |
|---|---|---|---|
| Core logic (`@crouton/frontend-core`) | vitest unit | existing composable specs, moved as-is | same specs, store instead of `ref` |
| UI widgets (autocomplete, select, modal, …) | vitest browser + harness + screenshot | **add** (only 3 exist) | element + Vue + Angular |
| Control renderers | vitest browser + variants + screenshot | 13 exist, **add** `ObjectControlRenderer` | element + Vue + Angular |
| Dispatch / layouts / array | vitest browser (`<crouton-form>` with fixture schemas) | **add** for `Dispatch.vue` / `FormComponent.vue` | element + Vue + Angular |
| Table, filter, column menu | vitest browser | extend `table.component.spec.ts` | element + Vue + Angular |
| Resource / relations / actions | vitest browser + existing specs (`resource.*.spec.ts`, `RelationCell.spec.ts`) | extend | element + Vue + Angular |
| Full app flows | Playwright e2e | `book-collection-e2e` must be green before phase 4 | same suite on Vue + the **same suite** on the Angular example app (see below) |

### Angular e2e parity

When the Angular binding is done, add `examples/book-collection/apps/frontend-angular`: the **same UI** as the Vue
frontend (same backend, same resources, same routes, sidebar, table, forms, relations, actions), built with `crouton-angular`.

- The Playwright specs in `book-collection-e2e` are made target-agnostic: no Vue-specific selectors, only roles/labels
  and `crouton-*` tags, with `baseURL` from the project config.
- Two Playwright projects, `vue` and `angular`, run the **same specs** against both frontends. Screenshot
  baselines are shared, so the two UIs must look the same.
- CI: the `angular` e2e project is required for merging from phase 7 onwards, next to `vue`.
- `scaffold-smoke` gets an Angular variant once `create-crouton` can scaffold an Angular frontend (follow-up, not part of this plan).

Phase 0 adds a CI check: a component may only be replaced if its contract spec exists and runs against both targets.

## Phases

Each phase is one or more PRs with **no behaviour change** in Vue (existing specs + `scaffold-smoke` stay green). In phases 4–6, every component PR follows the before/after test rule.

0. **Boundaries** — generate `libs/frontend-core` and `libs/elements` (private), tsconfig/vite/tsup aliases + bundling, Nx tags, lint guards, update `architecture.md`.
0b. **Test baseline** — `mount` ports, the `describe.each(targets)` contract setup, the missing specs for ui-vue widgets, `ObjectControlRenderer`, dispatch, layouts, table and resource; screenshot baselines; `book-collection-e2e` green.
1. **Core: transport & definitions** — HttpClient port, resourceApi, CrudRepository, pagination, csv, definition cache, sidebar, runtime config. Vue packages re-export.
2. **Core: i18n** — language store + `t()`, HTTP interceptor.
3. **Core: form controller + Zod** — form state, Zod validation, auto-save, unique check, option fetch/search, label hydration, display values, date model. Vue renderers use it through a vee-validate-free binding.
4. **Elements: leaf controls** — autocomplete, select, multiselect, date, string/number/textarea/boolean/toggle, color, markdown. The existing `*ControlRenderer.vue` files become ~10-line wrappers around the elements. Contract tests move to elements.
5. **Elements: dispatch** — `RendererRegistry` + `<crouton-form>`, layouts, array, read-only. `vueRenderer()` for custom renderers. `Dispatch.vue` is retired.
6. **Core + elements: resource** — resource controller, action descriptors, QueryPort, `<crouton-table>`, `<crouton-resource>`, relations, modal/toast.
7. **Angular binding** — `crouton-angular`: providers, router + QueryPort, `fromStore` → signal, generated signal directives (`input`/`model`/`output`) + `ControlValueAccessor`, `angularRenderer()`, `libs/auth-angular`; the contract specs run with `mountAngular`; `examples/book-collection/apps/frontend-angular` with the same UI as the Vue frontend, and the shared `book-collection-e2e` suite running against both (Playwright projects `vue` + `angular`).

Until phase 7 is done, an Angular app can already embed `<crouton-resource>` directly once phase 6 lands. That covers the hybrid period without needing a Vue runtime in Angular.

## Risks

- **Rewrite size:** ~125 Vue components → elements. Mitigated by doing leaf controls first and keeping Vue wrappers, so every step ships on its own.
- **Custom renderers:** apps' existing Vue custom cells/components must keep working → `vueRenderer()` is required from phase 5.
- **Form state:** dropping vee-validate changes edge cases (touched/blur timing, dirty). Port the existing specs first.
- **Zod ↔ JSON Schema parity:** crouton's custom keywords (formats, `unique`, conditional `required`) need explicit mapping + a drift test.
- **Reactivity:** deep `reactive()` in `useResources` → immutable store updates can break watchers relying on mutation.
- **Bundling:** both internal libs are inlined. Shared state (language, definition cache, custom-element registration) must exist once. Guard `customElements.define` against double registration, and let one package own the bundled copy.
- **Typing in templates:** custom elements are weakly typed in Vue/Angular templates → generate `GlobalComponents` / Angular directive typings from the element manifest.
- **Accessibility/focus:** popovers and modals in light DOM need the same focus-trap/ARIA behaviour as today; covered by the harness contract tests.

## Open questions

1. Lit or vanilla custom elements?
2. Which package owns the bundled copy of the internal libs (`crouton-forms-vue` is lowest in the graph)?
3. Screenshot tolerance for the before/after comparison (pixel-exact vs small threshold for font rendering)?
