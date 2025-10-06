import { create } from 'zustand'
import { listPortfolio, createPortfolio, updatePortfolio, deletePortfolio } from '@/lib/portfolioApi'

export const usePortfolio = create((set, get) => ({
  items: [],
  loading: false,
  error: null,

  fetch: async (params = {}) => {
    set({ loading: true, error: null })
    try {
      const data = await listPortfolio(params)
      set({ items: data, loading: false })
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },

  create: async (payload) => {
    set({ loading: true, error: null })
    try {
      await createPortfolio(payload)
      await get().fetch()
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },

  update: async (payload) => {
    set({ loading: true, error: null })
    try {
      await updatePortfolio(payload)
      await get().fetch()
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },

  remove: async (id) => {
    set({ loading: true, error: null })
    try {
      await deletePortfolio(id)
      await get().fetch()
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },
}))