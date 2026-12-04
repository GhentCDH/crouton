import { type AutoSave, type AutoSaveOptions, type AutoSaveStatus, createAutoSave } from '@crouton/frontend-core';
import { type Ref, ref } from 'vue';

export type { AutoSaveStatus };
export type UseAutoSaveOptions = AutoSaveOptions;
export type UseAutoSaveReturn = Omit<AutoSave, 'status'> & {
  /** Current save status. Bind to a status indicator in the UI. */
  status: Readonly<Ref<AutoSaveStatus>>;
};

/** Vue view of `createAutoSave`: same API, `status` as a ref. */
export const useAutoSave = (options: UseAutoSaveOptions): UseAutoSaveReturn => {
  const saver = createAutoSave(options);
  const status = ref(saver.status.get());
  saver.status.subscribe((v) => {
    status.value = v;
  });
  return { ...saver, status };
};
