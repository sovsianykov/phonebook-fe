import type { ApiResult } from "./types";

async function request<T>(
  url: string,
  options: RequestInit = {},
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      const message =
        body?.message ??
        (Array.isArray(body?.message) ? body.message[0] : `Request failed (${res.status})`);
      return { ok: false, error: typeof message === "string" ? message : `Request failed (${res.status})` };
    }

    // Some endpoints return no body (204, or empty 201)
    const text = await res.text();
    const data = text ? (JSON.parse(text) as T) : (undefined as unknown as T);
    return { ok: true, data };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}

export function apiGet<T>(url: string) {
  return request<T>(url, { method: "GET" });
}

export function apiPost<T>(url: string, body?: unknown) {
  return request<T>(url, {
    method: "POST",
    body: body ? JSON.stringify(body) : undefined,
  });
}

export function apiPut<T>(url: string, body?: unknown) {
  return request<T>(url, {
    method: "PUT",
    body: body ? JSON.stringify(body) : undefined,
  });
}

export function apiDelete<T>(url: string) {
  return request<T>(url, { method: "DELETE" });
}
