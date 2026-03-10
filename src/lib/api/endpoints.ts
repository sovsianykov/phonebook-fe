const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api/v1";

export const ENDPOINTS = {
  auth: {
    register: `${BASE}/auth/register`,
    login: `${BASE}/auth/login`,
    logout: `${BASE}/auth/logout`,
    me: `${BASE}/auth/me`,
  },
  contacts: {
    list: `${BASE}/contacts`,
    search: (q: string) => `${BASE}/contacts/search?q=${encodeURIComponent(q)}`,
    detail: (id: number) => `${BASE}/contacts/${id}`,
  },
} as const;
