<template>
  <Modal
    v-bind="modalProps"
    data-testid="form-modal"
    :open="true"
    :disable-close="false"
    :width="modalSize"
    @close-modal="onCancel"
  >
    <template #content>
      <!-- p-1/-m-1: room for the input focus ring (2px + 2px offset), so it is not clipped and never toggles a scrollbar -->
      <div class="overflow-auto p-1 -m-1">
        <slot name="content-before" />
        <FormComponent
          :id="`modal-${id}`"
          ref="formRef"
          :form-data="formData"
          :schema="schema"
          :ui-schema="uiSchema"
          :error-mode="errorMode"
          :http="properties.http"
          :renderers="renderers"
          @errors="onErrors"
          @change="onChange"
          @valid="onValid"
          @events="onFormEvents"
        />
        <slot name="content-after" />
      </div>
    </template>
    <template #actions>
      <!-- Auto-save mode: status indicator + optional Retry + Close -->
      <template v-if="properties.autoSave">
        <span class="text-sm mr-3" :class="autoSaveStatusClass">
          {{ autoSaveStatusLabel }}
        </span>
        <Btn
          v-if="autoSaveStatus === 'error'"
          :color="Color.secondary"
          :outline="true"
          :aria-label="t('actions.retry', 'Retry')"
          @click="onRetry"
        >
          {{ t('actions.retry', 'Retry') }}
        </Btn>
        <Btn
          :color="Color.secondary"
          :outline="true"
          :aria-label="t('actions.close', 'Close')"
          @click="onCancel"
        >
          {{ t('actions.close', 'Close') }}
        </Btn>
      </template>

      <!-- Normal mode: Cancel + Save -->
      <template v-else>
        <Btn
          :color="Color.secondary"
          :outline="true"
          data-testid="btn-cancel"
          :aria-label="t('actions.cancel', cancelLabel)"
          @click="onCancel"
        >
          {{ t('actions.cancel', cancelLabel) }}
        </Btn>
        <Btn :disabled="!valid" :aria-label="t('actions.save', saveLabel)" data-testid="btn-save" @click="onSubmit">
          {{ t('actions.save', saveLabel) }}
        </Btn>
      </template>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

import { Btn, Color, Modal } from '@ghentcdh/crouton-ui-vue';
import {
  FormModalEmits,
  FormModalProperties,
  provideUniqueCheck,
  useFormLogic,
} from '@ghentcdh/crouton-forms-vue';
import { useLanguage } from '../../i18n/useLanguage';

import FormComponent from '../FormComponent.vue';

const properties = defineProps(FormModalProperties);
const emits = defineEmits(FormModalEmits);
const { t } = useLanguage();
const formRef = ref<InstanceType<typeof FormComponent>>();
const formData = defineModel<Record<string, unknown>>();

provideUniqueCheck(properties.uniqueCheck ?? null);

const modalProps = computed(() => {
  const { data: _data, ...rest } = properties;
  return rest;
});

const {
  id,
  valid,
  renderers,
  autoSaveStatus,
  autoSaveStatusLabel,
  autoSaveStatusClass,
  onCancel,
  onValid,
  onChange,
  onSubmit,
  onRetry,
  onFormEvents,
  onErrors,
} = useFormLogic(properties, emits, formData as { value: Record<string, unknown> }, formRef);
</script>
