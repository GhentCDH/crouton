import { configureHttp, configureNotifier } from '@crouton/frontend-core';
import type { AxiosInstance } from 'axios';

import { NotificationService } from '@ghentcdh/crouton-ui-vue';

let _api: AxiosInstance;

/** Registers the app's axios instance for crouton-vue and as the core HTTP port. */
export const configureApi = (api: AxiosInstance) => {
  _api = api;
  configureHttp(api);
  configureNotifier(NotificationService);
};

export const useApi = (): AxiosInstance => {
  if (!_api) throw new Error('[crouton] useApi() called before configureApi()');
  return _api;
};
