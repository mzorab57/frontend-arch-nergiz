import { create } from 'zustand'
import { listServices, createService, updateService, deleteService } from '@/lib/serviceApi'

export const useServices = create((set, get) => ({
  items: [],
  loading: false,
  error: null,

  async fetch() {
    set({ loading: true, error: null })
    try {
      const data = await listServices()
      set({ items: data?.items ?? data ?? [], loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to load services', loading: false })
    }
  },

  async create(payload) {
    set({ loading: true, error: null })
    try {
      const data = await createService(payload)
      const item = data?.item ?? data
      set({ items: [item, ...get().items], loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to create service', loading: false })
    }
  },

  async update(payload) {
    set({ loading: true, error: null })
    try {
      const data = await updateService(payload)
      const item = data?.item ?? data
      set({ items: get().items.map((s) => (s.id === item.id ? item : s)), loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to update service', loading: false })
    }
  },

  async remove(id) {
    set({ loading: true, error: null })
    try {
      await deleteService(id)
      set({ items: get().items.filter((s) => s.id !== id), loading: false })
    } catch (e) {
      set({ error: e?.message ?? 'Failed to delete service', loading: false })
    }
  },
}))