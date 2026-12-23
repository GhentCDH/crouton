import './styles.css';

export { useFormLogic } from './composables/useFormLogic';

// Types
export { default as FormComponent } from './forms/FormComponent.vue';
export {
  JsonFormComponentEmits,
  JsonFormComponentProperties,
} from './forms/FormComponent.properties';
export type {
  Data,
  JsonFormComponentProp,
  SubmitFormEvent,
} from './forms/FormComponent.properties';

export { default as ReadonlyLabel } from './forms/renderers/controls/readonly/ReadonlyLabel.vue';
export { default as DatePicker } from './forms/renderers/controls/date/DatePicker.vue';
export { default as ControlLabel } from './forms/renderers/controls/ControlLabel.vue';

export type { ErrorMode } from './forms/errorMode';
export {
  ERROR_MODE_KEY,
  FORM_READONLY_KEY,
  FORM_SUBMITTED_KEY,
} from './forms/errorMode';
export { default as Dispatch } from './forms/Dispatch.vue';
export { scopeToPath } from '@crouton/frontend-core';
export type {
  FormModalProp,
  FormModalResult,
} from './forms/modal/FormModal.properties';

// Composables
export {
  provideForm,
  toFieldContext,
  useFormArray,
  useFormErrors,
  useFormField,
  useFormValues,
} from './forms/form-binding';
export type { CompatFieldContext, FormField } from './forms/form-binding';
export {
  useControlBinding,
  useCustomControlBinding,
} from './forms/renderers/controls/composables/useControlBinding';
export * from './forms/renderers/controls/composables/useReadonlyBinding';
export * from './composables/useFormEvents';
export { provideHttpClient, useHttpClient } from './composables/useHttpClient';
export { useAutocompleteDisplayValue } from './composables/useAutocompleteDisplayValue';
export { provideUniqueCheck, useUniqueCheckFn } from './composables/useUniqueValidator';
export { collectUniqueFields, withUniqueChecks } from '@crouton/frontend-core';
export type { UniqueCheckFn, UniqueField, UniqueScope } from '@crouton/frontend-core';
export { useAutoSave } from './composables/useAutoSave';
export {
  UI_TRANSLATOR_KEY,
  useUiTranslator,
} from './composables/useUiTranslator';
export type { UiTranslator } from './composables/useUiTranslator';
export {
  FORM_MODAL_OPENER_KEY,
  useModalOpener,
} from './composables/useModalOpener';
export type { ModalOpenerOptions } from './composables/useModalOpener';
export { useCroutonFormLogic } from './composables/useCroutonFormLogic';
export type {
  CroutonFormLogicEmitsType,
  CroutonFormLogicProps,
  FormResourceApi,
} from './composables/useCroutonFormLogic';
export type {
  AutoSaveStatus,
  UseAutoSaveOptions,
  UseAutoSaveReturn,
} from './composables/useAutoSave';
export {
  CROUTON_EDITABLE_RENDERERS,
  CROUTON_READONLY_RENDERERS,
  useDefaultRenderers,
} from './composables/useRendererProvider';

// Components
export { default as JsonForm } from './forms/FormComponent.vue';
/**
 * @deprecated Use `CroutonForm` from `@ghentcdh/crouton-vue` instead.
 */
export {
  FormModalEmits,
  FormModalProperties,
} from './forms/modal/FormModal.properties';
export { SharedFormProperties } from './forms/sharedForm.properties';
export { default as ViewModal } from './view/modal/ViewModal.vue';
export type { ViewModalResult } from './view/modal/ViewModal.properties';

// Renderers & testers
export * from './forms/renderers';
export {
  isComponentElement,
  isCustomLayout,
  isDateControl,
  isRelationControl,
  optionIsIgnoreCase,
} from './testers/tester';
// Layout: colspan → Tailwind class maps, reused by the visual form canvas
// (`crouton-editor-vue`) so it doesn't reimplement the same grid math.
export { COLSPAN, COLSPAN_READ_ONLY } from './forms/renderers/layout/colspan';
// Error handling
export { formatError, registerZodErrorMap } from '@crouton/frontend-core';

// Repository & table
export * from './table';
export * from './forms/renderers/controls/readonly/displayValue';
// Re-export crouton-core (explicit to support rollupTypes)
// filter
export {
  Operator,
  OperatorLabel,
  OperatorNoValue,
  OperatorOptions,
  OperatorsByType,
  buildFilter,
  buildSort,
  buildSortKey,
  extractFilters,
  filterToString,
  stringToFilter,
} from '@ghentcdh/crouton-core';
export type { FieldType, Filter, OperatorType } from '@ghentcdh/crouton-core';

// request & response models
export {
  RequestSchema,
  RequestSchemaWithOffset,
  ResponseRequestSchema,
  ResponseSchema,
  SortDirEnum,
} from '@ghentcdh/crouton-core';
export type {
  ListRequest,
  ResponseData,
  SortDir,
} from '@ghentcdh/crouton-core';

// zod types
export { PositiveRequestNumber, StringOrArray } from '@ghentcdh/crouton-core';

// schema
export {
  ModalSize,
  createSchema,
  enforceRequiredStringMinLength,
  findProperty,
} from '@ghentcdh/crouton-core';
export { ModalSize as Size } from '@ghentcdh/crouton-core';
export type {
  FormSchemaModel,
  JsonFormsLayout,
  ModalSizeType,
} from '@ghentcdh/crouton-core';
export type { ModalSizeType as SizeType } from '@ghentcdh/crouton-core';

// from-json builder
export { uiFromJsonSchema } from '@ghentcdh/crouton-core';

// relation types
export type { RelationType } from '@ghentcdh/crouton-core';

// json-config types
export { labelFromId } from '@ghentcdh/crouton-core';
export type {
  CalculatedColumn,
  DetailConfig,
  DetailControl,
  FieldInput,
  JsonAction,
  JsonActionCondition,
  JsonColumn,
  JsonColumnsMap,
  JsonIncludeEntry,
  JsonProcedureAction,
  RelationFieldInputOptions,
  SidebarGroupConfig,
} from '@ghentcdh/crouton-core';

// value-label
export { fromValueLabel, toValueLabel } from '@ghentcdh/crouton-core';
export type { ValueLabel, ValueLabelOption } from '@ghentcdh/crouton-core';

// layout builders
export {
  Builder,
  ContainerBuilder,
  ControlBuilder,
  ControlType,
  ElementBuilder,
  LayoutBuilder,
  LayoutType,
} from '@ghentcdh/crouton-core';
export type {
  ArrayAction,
  ArrayActionType,
  AutocompleteAllOptions,
  AutocompleteOptions,
  AutocompleteRemoteOptions,
  AutocompleteResourceOptions,
  Buildable,
  ControlOption,
  ControlShortcut,
  ControlTypes,
  CroutonElementOptions,
  CroutonLayoutOptions,
  DateOptions,
  DateRangeOptions,
  DetailOptions,
  MarkdownOptions,
  SelectOptions,
  TextAreaOptions,
} from '@ghentcdh/crouton-core';

// table
export {
  BooleanCellBuilder,
  TableBuilder,
  TextCellBuilder,
  findColumnDef,
} from '@ghentcdh/crouton-core';
export type {
  ColumnDef,
  KeyValueOption,
  TextCellOption,
  TextCellType,
} from '@ghentcdh/crouton-core';
