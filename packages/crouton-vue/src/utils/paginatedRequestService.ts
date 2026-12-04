import { PaginatedRequestController, filtersOf } from '@crouton/frontend-core';
import { computed } from 'vue';


import { fromStore } from './fromStore';

/**
 * Vue view of the core `PaginatedRequestController`: same API as before,
 * with the controller's stores exposed as refs.
 */
export abstract class PaginatedRequestService extends PaginatedRequestController {
  protected requestData = fromStore(this.requestStore);
  public loading = fromStore(this.loadingStore);
  pageData = fromStore(this.pageStore);
  sort = fromStore(this.sortStore);
  /** Active filter strings (wire format `field:value:operator`), always an array. */
  filters = computed<string[]>(() => filtersOf(this.requestData.value));
}
