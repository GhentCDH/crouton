import type { TranslationBundle } from '@crouton/i18n';

import { createStore } from '../store/store';
import { getUiDefaults } from './ui-defaults';

const STORAGE_KEY = 'crouton.language';

// Pre-seed from localStorage so the first Accept-Language header is not always 'en'.
// configureAllowedLanguages() corrects this if the plugin restricts the allowed set.
const _persistedLang =
  typeof localStorage !== 'undefined' ? (localStorage.getItem(STORAGE_KEY) ?? 'en') : 'en';

export const languageStore = createStore<string>(_persistedLang);
export const languagesStore = createStore<string[]>([]);
export const defaultLanguageStore = createStore<string>('en');
export const displayNamesStore = createStore<Record<string, string>>({});
/** Merged ui dictionary (defaults + backend `ui`) that `t()` reads. */
export const uiDictionaryStore = createStore<Record<string, unknown>>(
  getUiDefaults(_persistedLang) as Record<string, unknown>,
);
/** Full translation bundle for the current language (resources, enums, sidebarGroups, ui, validation). */
export const bundleStore = createStore<TranslationBundle>({});

let _userUiDict: Record<string, unknown> = {};

const mergeUiDictionary = () => {
  const defaults = getUiDefaults(languageStore.get()) as Record<string, unknown>;
  const user = _userUiDict;
  const merged: Record<string, unknown> = { ...defaults };
  for (const key of Object.keys(user)) {
    const d = defaults[key];
    const u = user[key];
    if (d && typeof d === 'object' && u && typeof u === 'object') {
      merged[key] = { ...(d as object), ...(u as object) };
    } else {
      merged[key] = u;
    }
  }
  uiDictionaryStore.set(merged);
};

/** Callback invoked after language changes — wired by useCrouton. */
let _onLanguageChange: (() => Promise<void>) | undefined;

/**
 * Compute the supported language set from the backend list and the plugin's allowed list.
 *
 * Rules:
 * - No plugin list → use backend list as-is (today's behaviour).
 * - No backend i18n → use plugin list alone.
 * - Both present → intersection; if empty, fall back to plugin default and warn once.
 */
export const resolveLanguages = (
  backend: string[] | undefined,
  plugin: string[] | undefined,
): { supported: string[]; defaultLanguage: string } => {
  if (!plugin?.length) {
    const supported = backend ?? [];
    return { supported, defaultLanguage: supported[0] ?? 'en' };
  }
  if (!backend?.length) {
    return { supported: plugin, defaultLanguage: plugin[0] ?? 'en' };
  }
  const intersection = backend.filter((l) => plugin.includes(l));
  if (!intersection.length) {
    const fallback = plugin[0] ?? 'en';
    console.warn(
      `[crouton] No language overlap between backend [${backend.join(', ')}] and plugin [${plugin.join(', ')}]. Using "${fallback}".`,
    );
    return { supported: [fallback], defaultLanguage: fallback };
  }
  return { supported: intersection, defaultLanguage: intersection[0] };
};

export type LanguageConfig = {
  /** Languages from the backend (i18n.languages from /_app/layout). */
  languages?: string[];
  /** Plugin's allowed set — narrows the backend list. Passed from CroutonPlugin options. */
  allowed?: string[];
  defaultLanguage?: string;
  displayNames?: Record<string, string>;
  /** Initial language. Falls back to persisted → navigator → default. */
  initial?: string;
  /** Persist selected language in localStorage (default: true). */
  persist?: boolean;
};

/**
 * Configure the language system. Called from `useCrouton.init()` after
 * the layout response provides the available languages.
 */
export const configureLanguage = (cfg: LanguageConfig = {}) => {
  const { persist = true } = cfg;

  const { supported, defaultLanguage: resolvedDefault } = resolveLanguages(cfg.languages, cfg.allowed);

  if (supported.length) languagesStore.set(supported);

  // Effective default: plugin default if supported, backend default if supported, first supported.
  const effectiveDefault =
    (cfg.defaultLanguage && supported.includes(cfg.defaultLanguage)
      ? cfg.defaultLanguage
      : supported.includes(resolvedDefault)
        ? resolvedDefault
        : supported[0]) ?? 'en';
  defaultLanguageStore.set(effectiveDefault);

  if (cfg.displayNames) displayNamesStore.set(cfg.displayNames);

  const persistedRaw =
    persist && typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
  const persisted = persistedRaw && supported.includes(persistedRaw) ? persistedRaw : null;

  // Overwrite persisted value that is no longer in the supported set.
  if (persist && persistedRaw && !persisted && typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, effectiveDefault);
  }

  const initial =
    (cfg.initial && supported.includes(cfg.initial) ? cfg.initial : null) ??
    persisted ??
    navigatorLanguage(supported) ??
    effectiveDefault;

  languageStore.set(supported.includes(initial) ? initial : effectiveDefault);

  if (persist) {
    localStorage.setItem(STORAGE_KEY, languageStore.get());
  }

  mergeUiDictionary();
};

/**
 * Apply the plugin's i18n restriction at boot time, before the first backend request.
 * Corrects the module-level localStorage pre-seed if the persisted language is not allowed.
 * Called from CroutonPlugin.install before createCrouton.
 */
export const configureAllowedLanguages = (i18n?: {
  languages?: string[];
  defaultLanguage?: string;
  initial?: string;
}) => {
  if (!i18n?.languages?.length) return; // No restriction — keep today's behaviour.

  const pluginLanguages = i18n.languages;
  const pluginDefault = i18n.defaultLanguage ?? pluginLanguages[0] ?? 'en';

  let lang: string;
  if (i18n.initial && pluginLanguages.includes(i18n.initial)) {
    lang = i18n.initial;
  } else {
    const persisted =
      typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    if (persisted && pluginLanguages.includes(persisted)) {
      lang = persisted;
    } else {
      lang = pluginDefault;
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, lang);
      }
    }
  }

  languageStore.set(lang);
  mergeUiDictionary();
};

/**
 * Look up a key in the `ui` dictionary delivered by `/_app/layout`.
 * Supports dotted paths: `t('actions.save')`.
 * Returns `fallback` (defaults to the key itself) when the path is missing.
 */
export const t = (path: string, fallback?: string): string => {
  const parts = path.split('.');
  let current: unknown = uiDictionaryStore.get();
  for (const part of parts) {
    if (current === null || typeof current !== 'object') return fallback ?? path;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === 'string' && current !== '' ? current : (fallback ?? path);
};

/** Replace the ui dictionary (called internally by useCrouton after layout fetch). */
export const setUiDictionary = (dict: Record<string, unknown>) => {
  _userUiDict = dict;
  mergeUiDictionary();
};

/**
 * Look up a key in the full translation bundle (resources, enums, sidebarGroups, ui, validation).
 * Supports dotted paths: `translator('resources.books.columns.title')`.
 * Returns `fallback` (defaults to the key itself) when the path is missing.
 */
export const translator = (path: string, fallback?: string): string => {
  const parts = path.split('.');
  let current: unknown = bundleStore.get();
  for (const part of parts) {
    if (current === null || typeof current !== 'object') return fallback ?? path;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === 'string' && current !== '' ? current : (fallback ?? path);
};

/** Replace the full translation bundle (called by useCrouton after /_app/translations fetch). */
export const setBundle = (bundle: TranslationBundle) => {
  bundleStore.set(bundle);
  // Keep ui dict in sync so t() still works.
  if (bundle.ui) {
    _userUiDict = bundle.ui as Record<string, unknown>;
    mergeUiDictionary();
  }
};

/**
 * Change the active language. Updates the language store, persists to
 * localStorage, and triggers a layout + FormDef refresh.
 */
export const setLanguage = async (lang: string) => {
  if (!languagesStore.get().includes(lang)) return;
  languageStore.set(lang);
  localStorage.setItem(STORAGE_KEY, lang);
  mergeUiDictionary();
  if (_onLanguageChange) await _onLanguageChange();
};

/** Register a callback for language changes (wired internally by useCrouton). */
export const onLanguageChange = (cb: () => Promise<void>) => {
  _onLanguageChange = cb;
};

/**
 * `Accept-Language` header for the active language. Bindings add it to every
 * outgoing request (axios interceptor, Angular HttpInterceptor, …).
 */
export const languageHeaders = (): Record<string, string> => {
  const lang = languageStore.get();
  return lang ? { 'Accept-Language': lang } : {};
};

/** Pick the best match from the browser's navigator.languages. */
const navigatorLanguage = (supported: string[]): string | undefined => {
  if (!supported.length || typeof navigator === 'undefined') return undefined;
  const lower = supported.map((s) => s.toLowerCase());
  for (const nav of navigator.languages ?? []) {
    const exact = lower.indexOf(nav.toLowerCase());
    if (exact !== -1) return supported[exact];
    const base = nav.split('-')[0].toLowerCase();
    const baseIdx = lower.indexOf(base);
    if (baseIdx !== -1) return supported[baseIdx];
  }
  return undefined;
};
