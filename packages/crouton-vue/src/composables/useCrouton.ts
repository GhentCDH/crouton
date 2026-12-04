import {
  CALLBACK_PATH,
  LOGIN_PATH,
  consumeLoginState,
  currentAppPath,
  handleCallback,
  setAppBase,
  setSessionToken,
  setupAuth,
} from '@crouton/auth-vue';
import {
  ResourceDefinitionCache,
  type SidebarNode,
  firstLeafId,
  isSidebarGroup,
  routeOfLeaf,
} from '@crouton/frontend-core';
import type { JsonFormsRendererRegistryEntry } from '@jsonforms/core';
import type { AxiosInstance } from 'axios';
import { type App, type ComputedRef, computed, ref } from 'vue';
import type { Router } from 'vue-router';

import type { ResourceDefinition, ResourceJson, ResourceJsonInput } from '@ghentcdh/crouton-core';
import type { CellRendererEntry } from '@ghentcdh/crouton-forms-vue';
import {
  CROUTON_EDITABLE_RENDERERS,
  CROUTON_READONLY_RENDERERS,
} from '@ghentcdh/crouton-forms-vue';
import { UI_TRANSLATOR_KEY } from '@ghentcdh/crouton-ui-vue';

import { localizeDefinition } from '../i18n/localize-definition';
import {
  configureAllowedLanguages,
  configureLanguage,
  installLanguageHeader,
  onLanguageChange,
  setBundle,
  setUiDictionary,
  useLanguage,
} from '../i18n/useLanguage';
import {
  customControlRenderers,
  relationReadonlyRenderers,
} from '../resource/renderers';
import { CROUTON_STATUS } from '../router';
import { type CustomComponentEntry } from '../utils/custom-component';
import { fromStore } from '../utils/fromStore';
import { configureApi, useApi } from './useApi';

export { menu } from './sidebar';
export { type SidebarGroup, type SidebarLeaf, type SidebarNode, isSidebarGroup } from '@crouton/frontend-core';
export type {
  ResourceDefinition,
  ResourceViewSchema,
  ResourceViewSchemas,
} from '@ghentcdh/crouton-core';

type LayoutResponse = {
  sidebar?: SidebarNode[];
  title?: string;
  logo?: string;
  autoSave?: boolean;
  tableDownload?: { csv?: boolean };
  isDev?: boolean;
  i18n?: {
    languages?: string[];
    defaultLanguage?: string;
    displayNames?: Record<string, string>;
  };
  ui?: Record<string, unknown>;
};

export const AppConfig = {
  VERSION: 'unknown',
  title: 'Crouton',
  /** Logo URL — served by the backend from `crouton.json` `logo` unless overridden here. */
  logo: undefined as string | undefined,
  /**
   * Whether form fields are saved automatically on edit.
   * Served by the backend via `GET /_app/layout` and mirrors `autoSave` in
   * `crouton.json`. Defaults to `true`; set to `false` in `crouton.json` to
   * restore explicit Save/Cancel buttons across the whole application.
   */
  autoSave: true,
  /**
   * Global table export defaults. Served by the backend via `GET /_app/layout`
   * from `rules.tableDownload` in `crouton.json`. A table overrides it via
   * `layout.table.download` in its resource.json. Hidden by default.
   */
  tableDownload: { csv: false } as { csv?: boolean },
  showErrors: false,
  debugValue: false,
  /**
   * Whether the connected backend has the visual resource builder enabled
   * (backend env var `CROUTON_SCHEMA_EDITOR`, defaults to `false` when unset).
   * Served by the backend via `GET /_app/layout`. Gates dev-only UI such as the
   * resource schema editor. Defaults to `false` here too, so dev-only
   * affordances stay hidden until the backend confirms it's enabled.
   */
  isDev: false,
  /** Extra control renderers merged on top of the built-in crouton renderers in form/edit modals. */
  renderers: [] as JsonFormsRendererRegistryEntry[],
  /** Extra renderers merged on top of the built-in crouton renderers in view (readonly) modals. */
  readonlyRenderers: [] as JsonFormsRendererRegistryEntry[],
  /** Extra cell renderers merged on top of the built-in crouton cell renderers in tables. */
  cellRenderers: [] as CellRendererEntry[],
  customComponents: [] as CustomComponentEntry[],
  /**
   * Restrict the languages the app supports.
   * `languages` narrows the backend's list to only the ones listed here.
   * `defaultLanguage` is used when the effective language cannot be determined.
   * `initial` forces the starting language, bypassing persisted/navigator resolution.
   */
  i18n: undefined as
    | undefined
    | {
        languages?: string[];
        defaultLanguage?: string;
        initial?: string;
      },
  /**
   * Default token values resolved at form-open time.
   * Keys match token names (e.g. `"$user"`); values can be any shape.
   * Pass at plugin init or update at runtime via `useCrouton().setDefault()`.
   */
  defaults: {} as Record<string, unknown>,
};

const sidebar = ref<SidebarNode[]>([]);
const formDefCache = new ResourceDefinitionCache(localizeDefinition);
// Reading it in a computedAsync makes the async re-run on invalidateAll().
const formDefVersion = fromStore(formDefCache.version);
const config = ref({ ...AppConfig });

const createCrouton = (
  api: AxiosInstance,
  _config: Partial<typeof AppConfig> = {},
) => {
  configureApi(api);
  const fetchBundle = () =>
    useApi()
      .get<Record<string, unknown>>('/_app/translations')
      .then((res) => setBundle(res.data))
      .catch(() => {
        // No translations endpoint — silently skip.
      });

  const fetchLayout = (overrides: Partial<typeof AppConfig> = {}) =>
    useApi()
      .get<LayoutResponse>('/_app/layout')
      .then((res) => {
        // Older/partial backends may omit `sidebar`; keep it iterable so
        // `routeOfLeaf` and friends never receive `undefined`.
        sidebar.value = Array.isArray(res.data.sidebar)
          ? res.data.sidebar
          : [];
        // Title from the backend wins unless the consumer passed an explicit override.
        if (res.data.title && !overrides.title) {
          config.value = { ...config.value, title: res.data.title };
        }
        if (res.data.logo && !overrides.logo) {
          config.value = { ...config.value, logo: res.data.logo };
        }
        // autoSave from the backend wins unless the consumer passed an explicit override.
        if (
          res.data.autoSave !== undefined &&
          overrides.autoSave === undefined
        ) {
          config.value = { ...config.value, autoSave: res.data.autoSave };
        }
        // tableDownload from the backend wins unless the consumer passed an explicit override.
        if (res.data.tableDownload && overrides.tableDownload === undefined) {
          config.value = { ...config.value, tableDownload: res.data.tableDownload };
        }
        // isDev always reflects the connected backend — never consumer-overridable.
        if (res.data.isDev !== undefined) {
          config.value = { ...config.value, isDev: res.data.isDev };
        }
        // i18n: configure language system from backend response, narrowed by plugin config.
        const i18nCfg = _config.i18n;
        if (res.data.i18n) {
          configureLanguage({
            languages: res.data.i18n.languages,
            defaultLanguage:
              res.data.i18n.defaultLanguage ?? i18nCfg?.defaultLanguage,
            displayNames: res.data.i18n.displayNames,
            allowed: i18nCfg?.languages,
            initial: i18nCfg?.initial,
          });
        } else if (i18nCfg?.languages?.length) {
          // No backend i18n, but plugin has a list — apply it so the UI still reflects the restriction.
          configureLanguage({
            allowed: i18nCfg.languages,
            defaultLanguage: i18nCfg.defaultLanguage,
            initial: i18nCfg.initial,
          });
        }
        // Store ui dictionary for t() lookups.
        if (res.data.ui) {
          setUiDictionary(res.data.ui);
        }
      })
      .catch(() => {
        console.error('no layout');
      });

  let initialized = false;

  const init = () => {
    if (initialized) {
      return;
    }
    initialized = true;
    installLanguageHeader(api);
    config.value = { ...AppConfig, ..._config };

    // When language changes, refresh layout (sidebar, title, ui dict),
    // re-fetch translation bundle, and invalidate cached FormDefs so
    // labels are re-translated in the new language.
    onLanguageChange(async () => {
      // Fetch bundle first so localizeDefinition uses the new bundle when
      // components re-fetch after invalidateAll() bumps the version.
      await fetchBundle();
      formDefCache.invalidateAll();
      await fetchLayout(_config);
    });

    // Wait for auth interceptors to be registered before fetching layout,
    // so any 401 from subsequent requests triggers login instead of failing silently.
    return _authReady
      .then(() => fetchLayout(_config))
      .then(() => fetchBundle())
      .then(() => {
        // Resource views can mount while the bundle request is still in flight;
        // any FormDef localized with an empty bundle stayed English forever.
        // Invalidate once so they refetch (and re-localize) with the bundle present.
        formDefCache.invalidateAll();
      });
  };


  return {
    init,
    /** Reactive when accessed during render — implemented as a getter so late `init()` calls update consumers. */
    get sidebar() {
      return sidebar.value;
    },
    version: computed(() => config.value.VERSION),
    title: computed(() => config.value.title),
    logo: computed(() => config.value.logo),
    autoSave: computed(() => config.value.autoSave),
    tableDownload: computed(() => config.value.tableDownload),
    showErrors: computed(() => config.value.showErrors),
    debugValue: computed(() => config.value.debugValue),
    isDev: computed(() => config.value.isDev),
    isAuthReady: computed(() => !_authPending.value),
    /** Consumer-supplied control renderers, merged on top of built-ins in form/edit modals. */
    get renderers() {
      return config.value.renderers;
    },
    get customComponents() {
      return config.value.customComponents;
    },
    /** Consumer-supplied renderers, merged on top of built-ins in view (readonly) modals. */
    get readonlyRenderers() {
      return config.value.readonlyRenderers;
    },
    /** Consumer-supplied cell renderers, merged on top of built-ins in tables. */
    get cellRenderers() {
      return config.value.cellRenderers;
    },
    get defaults() {
      return config.value.defaults;
    },
    setDefault: (token: string, value: unknown) => {
      config.value.defaults[token] = value;
    },
    registerFormDefById: (formId: string, formDef: ResourceDefinition) =>
      formDefCache.registerFormDefById(formId, formDef),
    registerJsonResource: (resource: ResourceJson | ResourceJsonInput) =>
      formDefCache.registerJsonResource(resource),
    getFormDefById: async (formId: string) => {
      void formDefVersion.value;
      return (
        formDefCache.getRegistered(formId) ??
        formDefCache.getById(routeOfLeaf(sidebar.value, formId))
      );
    },
    getFormByUri: (uri: string) => {
      void formDefVersion.value;
      return formDefCache.getByUri(uri);
    },
    invalidateFormDef: (formId: string) =>
      formDefCache.invalidate(routeOfLeaf(sidebar.value, formId)),
    /** API route for a sidebar id (resource `name`); the id itself when unknown. */
    routeOf: (formId: string): string => routeOfLeaf(sidebar.value, formId),
    invalidateAllFormDefs: () => formDefCache.invalidateAll(),
    /**
     * Re-fetches `/_app/layout` (sidebar, isDev, autoSave, title) without
     * needing the axios instance again. Used by the dev tools panel after a
     * database sync, since new/changed resources affect the sidebar and any
     * open ResourceTable's cached config.
     */
    refreshLayout: () => fetchLayout(),
    /** True when formId is accessible via the sidebar (visible, not hidden/draft). */
    isInSidebar: (formId: string): boolean =>
      sidebar.value.some((n) =>
        isSidebarGroup(n)
          ? n.children.some((c) => c.id === formId)
          : n.id === formId,
      ),
    /** First reachable formId from the sidebar, or undefined when sidebar is empty. */
    get firstSidebarId(): string | undefined {
      return firstLeafId(sidebar.value);
    },
  };
};
export type UseCrouton = {
  readonly sidebar: SidebarNode[];
  version: ComputedRef<string>;
  title: ComputedRef<string>;
  logo: ComputedRef<string | undefined>;
  autoSave: ComputedRef<boolean>;
  tableDownload: ComputedRef<{ csv?: boolean }>;
  showErrors: ComputedRef<boolean>;
  debugValue: ComputedRef<boolean>;
  isDev: ComputedRef<boolean>;
  /** True once auth setup has completed and requests are being sent with tokens. */
  isAuthReady: ComputedRef<boolean>;
  readonly renderers: JsonFormsRendererRegistryEntry[];
  readonly customComponents: CustomComponentEntry[];
  readonly readonlyRenderers: JsonFormsRendererRegistryEntry[];
  readonly cellRenderers: CellRendererEntry[];
  readonly defaults: Record<string, unknown>;
  setDefault: (token: string, value: unknown) => void;
  getFormDefById: (formId: string) => Promise<ResourceDefinition>;
  getFormByUri: (uri: string) => Promise<ResourceDefinition>;
  registerFormDefById: (
    formId: string,
    definition: ResourceDefinition,
  ) => ResourceDefinition;
  registerJsonResource: (resource: ResourceJson | ResourceJsonInput) => ResourceDefinition;
  invalidateFormDef: (formId: string) => void;
  routeOf: (formId: string) => string;
  invalidateAllFormDefs: () => void;
  refreshLayout: () => Promise<void>;
  isInSidebar: (formId: string) => boolean;
  readonly firstSidebarId: string | undefined;
};

type InternalCrouton = UseCrouton & { init?: () => Promise<void> | void };
let _crouton: InternalCrouton | null = null;
let _authReady: Promise<unknown> = Promise.resolve();
const _authPending = ref(true);

export const useCrouton = (): UseCrouton => {
  if (!_crouton) {
    throw new Error('First init the CroutonPlugin');
  }

  _crouton.init?.();

  return _crouton;
};

export const CroutonPlugin = (
  api: AxiosInstance,
  options: Partial<typeof AppConfig> & {
    router?: Router;
    /**
     * Log in when the app opens without a session (default `true`). `false`, or a
     * function returning `false` for the current path (e.g. `(path) => path.startsWith('/admin')`),
     * lets public pages load anonymously; a 401 from the API still triggers the login.
     */
    requireLogin?: boolean | ((path: string) => boolean);
  } = {},
) => ({
  install(app: App) {
    // Apply plugin language restriction before the first request goes out.
    configureAllowedLanguages(options.i18n);
    app.provide(
      CROUTON_EDITABLE_RENDERERS,
      [customControlRenderers, options.renderers ?? []].flat(),
    );
    app.provide(
      CROUTON_READONLY_RENDERERS,
      [relationReadonlyRenderers, options.readonlyRenderers ?? []].flat(),
    );
    app.provide(UI_TRANSLATOR_KEY, useLanguage().t);
    if (options.router) {
      options.router.addRoute({
        path: '/crouton/status',
        name: CROUTON_STATUS,
        component: () => import('../status/StatusView.vue'),
      });
    }
    _crouton = createCrouton(api, options);

    if (typeof window !== 'undefined') {
      // Router history base (e.g. `/book` from createWebHistory(BASE_URL)) so
      // auth paths resolve under the app's sub-path.
      setAppBase(options.router?.options.history.base ?? '');
      const authSetup = setupAuth('', api, { requireLogin: options.requireLogin });

      // Always register the callback route so the router doesn't 404.
      // The actual callback logic runs in the plugin install code (see below)
      // so it is not blocked by the loading screen hiding <router-view>.
      if (options.router) {
        options.router.addRoute({
          path: CALLBACK_PATH,
          component: { template: '<div />' },
        });
        // Provider chooser — shown when several login providers are configured.
        options.router.addRoute({
          path: LOGIN_PATH,
          component: () => import('../auth/LoginView.vue'),
        });
      }

      if (currentAppPath() === CALLBACK_PATH) {
        // Callback page: handle the OIDC code exchange here (not in a route
        // component) so it runs even while the loading screen hides <router-view>.
        _authReady = authSetup.then(async ({ flushQueue }) => {
          // Server-side login: the backend redirects here with the crouton
          // session token (or an error) in the URL fragment.
          const hash = new URLSearchParams(window.location.hash.slice(1));
          const returnedToken = hash.get('token');
          if (returnedToken || hash.get('error')) {
            // Strip the fragment so the token never sits in history.
            window.history.replaceState(null, '', window.location.pathname);
            // Only adopt a token from a login this tab started (state match):
            // never a `#token=` link crafted by someone else.
            const stateOk = consumeLoginState(hash.get('state'));
            const sessionToken = returnedToken && stateOk ? returnedToken : null;
            const error = sessionToken ? null : (hash.get('error') ?? 'invalid_state');
            if (sessionToken) setSessionToken(sessionToken);
            flushQueue();
            if (options.router) {
              await options.router.push(
                sessionToken ? '/' : { path: LOGIN_PATH, query: { error } },
              );
            }
            return;
          }
          try {
            await handleCallback();
          } catch {
            // State may be gone (e.g. Vite HMR reload on the callback URL consumed
            // it in a previous run). Fall through — flushQueue with no token so
            // the main page can redirect to login via the response interceptor.
          }
          flushQueue();
          if (options.router) await options.router.push('/');
        });
      } else {
        // Non-callback pages: authSetup handles flushQueue internally.
        _authReady = authSetup;
      }

      _authReady.then(() => {
        _authPending.value = false;
      });
    } else {
      _authPending.value = false;
    }
  },
});
