// Thin client over the OrangeHRM REST API v2 (session-cookie auth, D-021). It uses the request context
// of a browser context, so it shares that context's session. Only the method and URL appear in reports.
import type { APIRequestContext } from '@playwright/test';
import { API } from './env';

export type ApiResult<T = any> = { status: number; json: T | null };

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  private async call(method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, data?: unknown): Promise<ApiResult> {
    const r = await this.request.fetch(API + path, { method, data, failOnStatusCode: false, headers: { Accept: 'application/json' } });
    let json = null;
    try { json = await r.json(); } catch { /* not JSON */ }
    return { status: r.status(), json };
  }
  get(path: string) { return this.call('GET', path); }
  post(path: string, data: unknown) { return this.call('POST', path, data); }
  put(path: string, data: unknown) { return this.call('PUT', path, data); }
  del(path: string, data?: unknown) { return this.call('DELETE', path, data); }

  async list<T = any>(path: string): Promise<T[]> {
    const r = await this.get(path);
    if (r.status !== 200) throw new Error(`GET ${path} answered HTTP ${r.status}`);
    return (r.json?.data ?? []) as T[];
  }
}

// The API returns text HTML-encoded (observed in M4); the UI shows it decoded.
export const decode = (x: unknown) => String(x ?? '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'");

export type Unit = { id: number; name: string; level?: number; children?: Unit[] };
export const flatten = (nodes: Unit[] | Unit | undefined, out: Unit[] = []): Unit[] => {
  for (const n of Array.isArray(nodes) ? nodes : nodes ? [nodes] : []) { out.push(n); flatten(n.children, out); }
  return out;
};
