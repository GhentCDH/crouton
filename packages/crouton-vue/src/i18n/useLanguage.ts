import {
  bundleStore,
  defaultLanguageStore,
  displayNamesStore,
  languageHeaders,
  languageStore,
  languagesStore,
  setLanguage,
  t as coreT,
  translator as coreTranslator,
  uiDictionaryStore,
} from '@crouton/frontend-core';
import type { TranslationBundle } from '@crouton/i18n';
import type { AxiosInstance } from 'axios';
import type { Ref } from 'vue';

import { fromStore } from '../utils/fromStore';

const language = fromStore(languageStore);
const languages = fromStore(languagesStore);
const defaultLanguage = fromStore(defaultLanguageStore);
const displayNames = fromStore(displayNamesStore);
const bundle = fromStore(bundleStore);
const uiDictionary = fromStore(uiDictionaryStore);

// Read the ref first so Vue tracks the dictionary and re-renders on a language change.
const t = (path: string, fallback?: string): string => {
  void uiDictionary.value;
  return coreT(path, fallback);
};

const translator = (path: string, fallback?: string): string => {
  void bundle.value;
  return coreTranslator(path, fallback);
};

/** Reactive view of the language state in `@crouton/frontend-core`. */
export const useLanguage = (): {
  language: Readonly<Ref<string>>;
  languages: Readonly<Ref<string[]>>;
  defaultLanguage: Readonly<Ref<string>>;
  displayNames: Readonly<Ref<Record<string, string>>>;
  bundle: Readonly<Ref<TranslationBundle>>;
  setLanguage: (lang: string) => Promise<void>;
  /** Translate a key in the ui dictionary (backward-compat). */
  t: (path: string, fallback?: string) => string;
  /** Translate any key in the full bundle (resources, enums, sidebarGroups, ui, validation). */
  translator: (path: string, fallback?: string) => string;
} => ({
  language,
  languages,
  defaultLanguage,
  displayNames,
  bundle,
  setLanguage,
  t,
  translator,
});

/** Sets `Accept-Language` on every outgoing request. Call once after creating your axios instance. */
export const installLanguageHeader = (api: AxiosInstance) => {
  api.interceptors.request.use((config) => {
    config.headers.set(languageHeaders());
    return config;
  });
};
