import { create } from 'zustand'
import { listContacts, createContact, updateContact, deleteContact } from '@/lib/contactsApi'

export const useContacts = create((set, get) => ({
  items: [],
  loading: false,
  error: null,

  async fetch() {
    set({ loading: true, error: null })
    try {
      const data = await listContacts()
      // backend may return array directly
      const items = Array.isArray(data) ? data : (data?.items ?? data ?? [])
      set({ items, loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to load contacts', loading: false })
    }
  },

  async create(payload) {
    set({ loading: true, error: null })
    try {
      const data = await createContact(payload)
      // backend returns { message, contact_id }
      const id = data?.contact_id ?? data?.id ?? null
      const item = { ...(payload || {}), id }
      set({ items: [item, ...get().items], loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to create contact', loading: false })
    }
  },

  async update(payload) {
    set({ loading: true, error: null })
    try {
      const data = await updateContact(payload)
      // backend returns just { message }, so merge with payload
      const updated = { ...(get().items.find(c => c.id === payload.id) || {}), ...(payload || {}), ...(data?.item ?? {}) }
      set({ items: get().items.map((c) => (c.id === updated.id ? updated : c)), loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to update contact', loading: false })
    }
  },

  async remove(id) {
    set({ loading: true, error: null })
    try {
      await deleteContact(id)
      set({ items: get().items.filter((c) => c.id !== id), loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to delete contact', loading: false })
    }
  },
}))