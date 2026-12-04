/** Request options understood by every crouton HTTP call. Axios accepts this shape as-is. */
export type HttpRequestConfig = {
  params?: Record<string, unknown>;
  paramsSerializer?: (params: Record<string, unknown>) => string;
  signal?: AbortSignal;
  headers?: Record<string, string>;
  [key: string]: unknown;
};

/**
 * HTTP port. The app passes its client (an axios instance fits) once via
 * `configureHttp`; core never imports a concrete HTTP library.
 */
export interface HttpClient {
  get<T = unknown>(url: string, config?: HttpRequestConfig): Promise<{ data: T }>;
  post<T = unknown>(url: string, data?: unknown, config?: HttpRequestConfig): Promise<{ data: T }>;
  patch<T = unknown>(url: string, data?: unknown, config?: HttpRequestConfig): Promise<{ data: T }>;
  delete<T = unknown>(url: string, config?: HttpRequestConfig): Promise<{ data: T }>;
}

let http: HttpClient | undefined;

export const configureHttp = (client: HttpClient) => {
  http = client;
};

export const getHttp = (): HttpClient => {
  if (!http) throw new Error('[crouton] HTTP client used before configureHttp()');
  return http;
};

/** HTTP status of a failed request (axios-style `error.response.status`), if any. */
export const httpErrorStatus = (error: unknown): number | undefined =>
  (error as { response?: { status?: number } })?.response?.status;

/** Repeat array params (`?a=1&a=2`) instead of axios' default `a[]=1`. */
export const paramsSerializer = (params: Record<string, unknown>) => {
  const p = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (Array.isArray(val)) val.forEach((v) => p.append(key, String(v)));
    else p.append(key, String(val));
  });
  return p.toString();
};
