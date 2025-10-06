import { create } from 'zustand'
import { listPortfolioImages, createPortfolioImage, updatePortfolioImage, deletePortfolioImage } from '@/lib/portfolioImageApi'

export const usePortfolioImages = create((set, get) => ({
  items: [],
  loading: false,
  error: null,

  async fetch(params = {}) {
    set({ loading: true, error: null })
    try {
      const data = await listPortfolioImages(params)
      const items = Array.isArray(data) ? data : (data?.items ?? data ?? [])
      set({ items, loading: false })
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to load portfolio images'
      set({ error: msg, loading: false })
    }
  },

  async create(payload) {
    set({ loading: true, error: null })
    try {
      const data = await createPortfolioImage(payload)
      // Backend returns { message, ids } for multi-create; refetch to sync
      if (Array.isArray(data?.ids)) {
        await get().fetch({ portfolio_id: payload.portfolio_id })
      } else {
        const item = data?.item ?? data
        set({ items: [item, ...get().items], loading: false })
      }
      set({ loading: false })
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to create portfolio image'
      set({ error: msg, loading: false })
    }
  },

  async update(payload) {
    set({ loading: true, error: null })
    try {
      const data = await updatePortfolioImage(payload)
      // After update, simplest is to refetch the list for the given portfolio
      await get().fetch({ portfolio_id: payload.portfolio_id })
      set({ loading: false })
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to update portfolio image'
      set({ error: msg, loading: false })
    }
  },

  async remove(id) {
    set({ loading: true, error: null })
    try {
      await deletePortfolioImage(id)
      set({ items: get().items.filter((img) => img.id !== id), loading: false })
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to delete portfolio image'
      set({ error: msg, loading: false })
    }
  },
}))