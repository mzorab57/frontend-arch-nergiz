import { create } from 'zustand'
import { listCategories, createCategory, updateCategory, deleteCategory } from '@/lib/categoriesApi'

export const useCategories = create((set, get) => ({
  items: [],
  loading: false,
  error: null,

  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const data = await listCategories()
      set({ items: data, loading: false })
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },

  create: async (payload) => {
    set({ loading: true, error: null })
    try {
      await createCategory(payload)
      await get().fetch()
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },

  update: async (payload) => {
    set({ loading: true, error: null })
    try {
      await updateCategory(payload)
      await get().fetch()
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },

  remove: async (id) => {
    set({ loading: true, error: null })
    try {
      await deleteCategory(id)
      await get().fetch()
    } catch (e) {
      set({ error: e?.response?.data || e.message, loading: false })
    }
  },
}))