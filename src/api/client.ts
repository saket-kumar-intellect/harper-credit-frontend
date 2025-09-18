import { getEnv } from '@/utils/env';
import { generateRequestId } from '@/utils/requestId';

export type ApiDebug = {
  request: {
    url: string;
    method: string;
    headers: Record<string, string>;
    body?: unknown;
  };
  response: {
    status: number;
    headers: Record<string, string>;
    body: unknown;
  };
};

export type ApiResult<T> = {
  ok: boolean;
  data?: T;
  error?: unknown;
  debug: ApiDebug;
};

async function request<T>(path: string, options: RequestInit & { bodyJson?: unknown } = {}): Promise<ApiResult<T>> {
  const { apiBase } = getEnv();
  const url = `${apiBase}${path}`;
  const requestId = generateRequestId();
  const headers = new Headers(options.headers || {});
  headers.set('X-Request-ID', requestId);
  if (options.bodyJson !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  const reqInit: RequestInit = {
    ...options,
    headers,
    body: options.bodyJson !== undefined ? JSON.stringify(options.bodyJson) : options.body,
  };

  const debugReq = {
    url,
    method: (options.method || 'GET').toUpperCase(),
    headers: Object.fromEntries(headers.entries()),
    body: options.bodyJson,
  };

  try {
    const res = await fetch(url, reqInit);
    const resHeaders = Object.fromEntries(res.headers.entries());
    let body: unknown = null;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      body = await res.json().catch(() => null);
    } else {
      body = await res.text().catch(() => null);
    }
    return {
      ok: res.ok,
      data: (res.ok ? (body as T) : undefined),
      error: res.ok ? undefined : body,
      debug: {
        request: debugReq,
        response: {
          status: res.status,
          headers: resHeaders,
          body,
        },
      },
    };
  } catch (error) {
    return {
      ok: false,
      error,
      debug: {
        request: debugReq,
        response: {
          status: 0,
          headers: {},
          body: null,
        },
      },
    };
  }
}

export type CreateApplicationPayload = {
  first_name: string;
  middle_name?: string | null;
  last_name: string;
  email: string;
  phone: string;
  annual_income: number;
  employment_status: string;
  product: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
};

export type Application = {
  id: string;
  status: string;
  score: number;
  product: string;
} & CreateApplicationPayload;

export async function createApplication(payload: CreateApplicationPayload): Promise<ApiResult<{ id: string }>> {
  return request<{ id: string }>(`/api/applications`, {
    method: 'POST',
    bodyJson: payload,
  });
}

export async function getApplication(id: string): Promise<ApiResult<Application>> {
  return request<Application>(`/api/applications/${encodeURIComponent(id)}`, {
    method: 'GET',
  });
}


