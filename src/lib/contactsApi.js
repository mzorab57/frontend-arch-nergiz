import api from '@/lib/axios'

export async function listContacts(params = {}) {
  const { data } = await api.get('/contacts', { params })
  return data
}

export async function createContact(payload) {
  const { data } = await api.post('/contacts', payload)
  return data
}

export async function updateContact(payload) {
  const { data } = await api.put('/contacts', payload)
  return data
}

export async function deleteContact(id) {
  const { data } = await api.delete('/contacts', { data: { id } })
  return data
}