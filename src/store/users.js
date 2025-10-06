import { create } from 'zustand'
import { listUsers, createUser, updateUser, deleteUser } from '@/lib/userApi'

export const useUsers = create((set, get) => ({
  items: [],
  loading: false,
  error: null,

  async fetch() {
    set({ loading: true, error: null })
    try {
      const data = await listUsers()
      const items = Array.isArray(data) ? data : (data?.items ?? data ?? [])
      set({ items, loading: false })
      
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to load users'
      set({ error: msg, loading: false })
    }
  },

  async create(payload) {
    set({ loading: true, error: null })
    try {
      const data = await createUser(payload)
      const item = data?.user ?? data
      set({ items: [item, ...get().items], loading: false })
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to create user'
      set({ error: msg, loading: false })
    }
  },

  async update(payload) {
    set({ loading: true, error: null })
    try {
      const data = await updateUser(payload)
      const apiItem = data?.user ?? data
      const updated = { ...(get().items.find(u => u.id === payload.id) || {}), ...(payload || {}), ...(apiItem || {}) }
      set({ items: get().items.map((u) => (u.id === updated.id ? updated : u)), loading: false })
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to update user'
      set({ error: msg, loading: false })
    }
  },

  async remove(id) {
    set({ loading: true, error: null })
    try {
      await deleteUser(id)
      set({ items: get().items.filter((u) => u.id !== id), loading: false })
    } catch (e) {
      const msg = e?.response?.data?.error || e?.response?.data?.message || e?.message || 'Failed to delete user'
      set({ error: msg, loading: false })
    }
  },
}))