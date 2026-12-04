import './styles.css';

export { default as ResourceTable } from './resource/ResourceTable.vue';

export { isCustomFormat } from './resource/renderers';

export {
  type ResourceApiInstance,
  type RuntimeConfig,
  croutonApiCall,
  getRuntimeConfig,
  loadRuntimeConfig,
  resourceApi,
} from '@crouton/frontend-core';
export { useResourceApi } from './resource/resource.api';
export { configureApi, useApi } from './composables/useApi';

export * from './router';
export * from './composables/useCrouton';
export { useAuth } from '@crouton/auth-vue';
export { useLanguage } from './i18n/useLanguage';
export { default as LanguageSelect } from './i18n/LanguageSelect.vue';
export * from './resource/resource-modal';
export * from './resource/useResources';
export * from './relation/useRelationBinding';
export { default as RelationButton } from './relation/RelationButton.vue';
export { default as RelationInline } from './relation/RelationInline.vue';
/**
 * Dev-only panel for the visual resource builder's database sync tools
 * (generate a resource.json for a new DB table, or reload/diff everything
 * against the current Prisma schema). Only renders anything useful when the
 * connected backend has `CROUTON_SCHEMA_EDITOR` enabled — mount it wherever
 * your app's shell/sidebar makes sense (crouton-vue has no opinion on that).
 */
export { default as DevResourcesPanel } from './dev-tools/DevResourcesPanel.vue';
export * from './csv';
export * from './utils/computedAsync';
export * from './utils/custom-component';
export * from './utils/PageService';
export * from './status';

export type { ControlElement, JsonSchema } from '@jsonforms/core';
export { rankWith } from '@jsonforms/core';
export * from './relation';
export * from '@ghentcdh/crouton-ui-vue';
export {
  DatePicker,
  TableComponent,
  useControlBinding,
  useFormEvents,
} from '@ghentcdh/crouton-forms-vue';
export * from './forms';
export { parseSchema } from '@ghentcdh/crouton-core';
