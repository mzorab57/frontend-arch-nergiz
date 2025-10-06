import api from '@/lib/axios'

export async function listUsers(params = {}) {
  const { data } = await api.get('/users', { params })  
  return data
}

export async function createUser(payload) {
  const { data } = await api.post('/users', payload)
  return data
}

export async function updateUser(payload) {
  if (payload?.id == null) throw new Error('User ID is required for update')
  const { data } = await api.put(`/users/${payload.id}`, payload)
  return data
}

export async function deleteUser(id) {
  const { data } = await api.delete(`/users/${id}`)
  return data
}