import { create } from "zustand";
import type { Contact } from "@/types/contact";
import type { ContactFormData } from "@/schemas/contact";
import { apiGet, apiPost, apiPut, apiDelete } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";

interface ContactState {
  contacts: Contact[];
  currentContact: Contact | null;
  loading: boolean;
  error: string | null;
  fetchContacts: () => Promise<void>;
  searchContacts: (query: string) => Promise<void>;
  fetchContact: (id: number) => Promise<void>;
  createContact: (data: ContactFormData) => Promise<boolean>;
  updateContact: (id: number, data: ContactFormData) => Promise<boolean>;
  deleteContact: (id: number) => Promise<boolean>;
  clearError: () => void;
  clearCurrentContact: () => void;
}

export const useContactStore = create<ContactState>((set) => ({
  contacts: [],
  currentContact: null,
  loading: false,
  error: null,

  fetchContacts: async () => {
    set({ loading: true, error: null });
    const result = await apiGet<Contact[]>(ENDPOINTS.contacts.list);
    if (result.ok) {
      set({ contacts: result.data, loading: false });
    } else {
      set({ error: result.error, loading: false });
    }
  },

  searchContacts: async (query: string) => {
    set({ loading: true, error: null });
    const result = await apiGet<Contact[]>(ENDPOINTS.contacts.search(query));
    if (result.ok) {
      set({ contacts: result.data, loading: false });
    } else {
      set({ error: result.error, loading: false });
    }
  },

  fetchContact: async (id: number) => {
    set({ loading: true, error: null });
    const result = await apiGet<Contact>(ENDPOINTS.contacts.detail(id));
    if (result.ok) {
      set({ currentContact: result.data, loading: false });
    } else {
      set({ error: result.error, loading: false });
    }
  },

  createContact: async (data: ContactFormData) => {
    set({ loading: true, error: null });
    const result = await apiPost<Contact>(ENDPOINTS.contacts.list, data);
    if (result.ok) {
      set((state) => ({
        contacts: [...state.contacts, result.data],
        loading: false,
      }));
      return true;
    }
    set({ error: result.error, loading: false });
    return false;
  },

  updateContact: async (id: number, data: ContactFormData) => {
    set({ loading: true, error: null });
    const result = await apiPut<Contact>(ENDPOINTS.contacts.detail(id), data);
    if (result.ok) {
      set((state) => ({
        contacts: state.contacts.map((c) => (c.id === id ? result.data : c)),
        currentContact: result.data,
        loading: false,
      }));
      return true;
    }
    set({ error: result.error, loading: false });
    return false;
  },

  deleteContact: async (id: number) => {
    set({ loading: true, error: null });
    const result = await apiDelete(ENDPOINTS.contacts.detail(id));
    if (result.ok) {
      set((state) => ({
        contacts: state.contacts.filter((c) => c.id !== id),
        currentContact: null,
        loading: false,
      }));
      return true;
    }
    set({ error: result.error, loading: false });
    return false;
  },

  clearError: () => set({ error: null }),
  clearCurrentContact: () => set({ currentContact: null }),
}));
