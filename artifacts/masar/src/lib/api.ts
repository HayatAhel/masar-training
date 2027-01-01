import { useMutation, useQuery, useQueryClient, type UseQueryOptions } from '@tanstack/react-query';
import type { Endpoint } from '@workspace/contracts';
import type { z } from 'zod';

const base = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/api`;
export let contextKey = localStorage.getItem('masar.context') ?? '';
export function setContextKey(k: string) { contextKey = k; localStorage.setItem('masar.context', k); }

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}

type Params = Record<string, string>;
export interface CallOptions {
  params?: Params;
  query?: Record<string, string | undefined>;
  body?: unknown;
  /** multipart only: field name -> file(s) */
  files?: Record<string, File | File[] | undefined>;
}

const fill = (path: string, params?: Params) => path.replace(/:(\w+)/g, (_, k) => encodeURIComponent(params?.[k] ?? ''));

export async function call<R>(e: Endpoint<R, z.ZodTypeAny | null>, o: CallOptions = {}): Promise<R> {
  const query = new URLSearchParams(Object.entries(o.query ?? {}).filter((x): x is [string, string] => !!x[1]));
  const url = base + fill(e.path, o.params) + (query.size ? `?${query}` : '');
  const headers: Record<string, string> = { 'x-masar-context': contextKey, 'x-masar-request': '1' };
  let body: BodyInit | undefined;
  if (e.multipart) {
    const form = new FormData();
    form.append('data', JSON.stringify(o.body ?? {}));
    for (const [field, f] of Object.entries(o.files ?? {})) for (const file of [f].flat()) if (file) form.append(field, file);
    body = form;
  } else if (e.method !== 'GET' && e.method !== 'DELETE') {
    headers['content-type'] = 'application/json';
    body = JSON.stringify(o.body ?? {});
  }
  const res = await fetch(url, { method: e.method, headers, body, credentials: 'same-origin' });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, json?.code ?? 'server_error', json?.error ?? res.statusText);
  return json as R;
}

/** GET endpoint as a react-query. Key: [path, params, query, context]. */
export function useApi<R>(e: Endpoint<R>, o: Pick<CallOptions, 'params' | 'query'> = {}, extra: Partial<UseQueryOptions<R, ApiError>> = {}) {
  return useQuery<R, ApiError>({ queryKey: [e.path, o.params ?? null, o.query ?? null, contextKey], queryFn: () => call(e, o), ...extra });
}

/** Mutation for any endpoint. Refreshes all queries on success. */
export function useAction<R>(e: Endpoint<R, z.ZodTypeAny | null>) {
  const qc = useQueryClient();
  return useMutation<R, ApiError, CallOptions | void>({
    mutationFn: (o) => call(e, o ?? {}),
    onSuccess: () => { void qc.invalidateQueries(); },
  });
}

/** Link target for a private file. */
export const downloadHref = (path: string) => `${base}${path}?context=${encodeURIComponent(contextKey)}`;
