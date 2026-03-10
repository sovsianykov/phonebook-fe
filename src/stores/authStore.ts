import { create } from "zustand";
import type { User } from "@/types/user";
import { apiGet, apiPost } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  checkAuth: () => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,

  checkAuth: async () => {
    set({ loading: true });
    const result = await apiGet<User>(ENDPOINTS.auth.me);
    if (result.ok) {
      set({ user: result.data, loading: false });
      return true;
    }
    set({ user: null, loading: false });
    return false;
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    const result = await apiPost<User>(ENDPOINTS.auth.login, { email, password });
    if (result.ok) {
      set({ user: result.data, loading: false });
      return true;
    }
    set({ loading: false, error: result.error });
    return false;
  },

  register: async (email, password) => {
    set({ loading: true, error: null });
    const result = await apiPost<User>(ENDPOINTS.auth.register, { email, password });
    if (result.ok) {
      set({ loading: false });
      return true;
    }
    set({ loading: false, error: result.error });
    return false;
  },

  logout: async () => {
    await apiPost(ENDPOINTS.auth.logout);
    set({ user: null });
  },

  clearError: () => set({ error: null }),
}));
