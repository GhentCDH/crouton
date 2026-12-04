import { resourceApi } from '@crouton/frontend-core';

import { useCrouton } from '../composables/useCrouton';

export const useResourceApi = async (
  formDefId: string,
  defaultUriParams: Record<string, string> = {},
) => {
  const formDef = await useCrouton().getFormDefById(formDefId);

  return resourceApi(formDef, defaultUriParams);
};
