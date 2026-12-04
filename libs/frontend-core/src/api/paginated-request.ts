import { type ListRequest as Request, RequestSchema } from '@ghentcdh/crouton-core';

import { createStore } from '../store/store';

export type PaginatedApiResponse = {
  request?: {
    count?: number;
    pageSize?: number;
    page?: number;
    totalPages?: number;
    sort?: string;
    sortDir?: string;
  };
};

export type PageData = { count: number; pageSize: number; page: number; totalPages: number };
export type SortState = { sortColumn: string; sortDirection: string };

/** Active filter strings (wire format `field:value:operator`), always an array. */
export const filtersOf = (request: Request): string[] => {
  const f = request.filter as string | string[] | undefined;
  return f == null ? [] : Array.isArray(f) ? f : [f];
};

/**
 * Shared request/pagination state for list endpoints, framework-free.
 *
 * Subclasses implement `loadDataRequest` and optionally `afterLoadData`.
 * State lives in stores; bindings bridge them to their own reactivity.
 */
export abstract class PaginatedRequestController {
  protected readonly requestStore = createStore<Request>(RequestSchema.parse({}));
  readonly loadingStore = createStore(true);
  readonly pageStore = createStore<PageData>({ count: 0, pageSize: 1, page: 1, totalPages: 1 });
  readonly sortStore = createStore<SortState>({ sortColumn: '', sortDirection: '' });
  private abortController: AbortController | null = null;

  /** Sort restored by `sortTo(id, null)`; unset keys use the server default (`id` asc). */
  protected defaultSort: Partial<Pick<Request, 'sort' | 'sortDir'>> = {};

  constructor(
    initialRequestParams: Partial<Request>,
    private onRequest: (request: Request) => void,
  ) {
    this.requestStore.set(RequestSchema.parse({ ...initialRequestParams }));
  }

  get request(): Request {
    return this.requestStore.get();
  }

  public reload() {
    return this.loadData();
  }

  protected abstract loadDataRequest(signal: AbortSignal): Promise<PaginatedApiResponse>;

  protected afterLoadData(_data: PaginatedApiResponse): void {
    // Optional hook for subclasses that keep the loaded rows themselves.
  }

  protected async loadData(): Promise<PaginatedApiResponse | null> {
    this.abortController?.abort();
    this.abortController = new AbortController();
    const { signal } = this.abortController;

    this.loadingStore.set(true);

    if (this.request.page < 1) {
      this.requestStore.set({ ...this.request, page: 1 });
    }

    try {
      const data = await this.loadDataRequest(signal);

      if (signal.aborted) return null;

      const request = data?.request ?? {};
      this.pageStore.set({
        count: request.count ?? 0,
        pageSize: request.pageSize ?? 1,
        page: request.page ?? 1,
        totalPages: request.totalPages ?? 1,
      });
      this.sortStore.set({
        sortColumn: request.sort ?? '',
        sortDirection: request.sortDir ?? '',
      });
      this.afterLoadData(data);
      return data;
    } catch (e) {
      if (signal.aborted) return null;
      throw e;
    } finally {
      if (!signal.aborted) this.loadingStore.set(false);
    }
  }

  protected updateRequest = (data: Partial<Request>) => {
    const merged = { ...this.request, ...data };
    this.requestStore.set(
      Object.fromEntries(Object.entries(merged).filter(([, v]) => v !== undefined)) as Request,
    );
    this.onRequest(this.request);
    this.reload();
  };

  onSort = (id: string) => {
    const sortDir = this.request.sort === id && this.request.sortDir === 'asc' ? 'desc' : 'asc';
    this.updateRequest({ sort: id, sortDir });
  };

  /** Sort on `id` in an explicit direction; `null` restores the default sort. */
  sortTo = (id: string, dir: 'asc' | 'desc' | null) => {
    this.updateRequest(
      dir
        ? { sort: id, sortDir: dir }
        : { sort: this.defaultSort.sort ?? 'id', sortDir: this.defaultSort.sortDir ?? 'asc' },
    );
  };

  updatePage = (page: number) => {
    this.updateRequest({ page });
  };

  updatePageSize = (size: number) => {
    this.updateRequest({ pageSize: size, page: 1 });
  };
}
