import api from '@/lib/axios'

export async function listPortfolio(params = {}) {
  const { data } = await api.get('/portfolio', { params })
  return data
}

export async function createPortfolio(payload) {
  const { data } = await api.post('/portfolio', payload)
  return data
}

export async function updatePortfolio(payload) {
  const { data } = await api.put('/portfolio', payload)
  return data
}

export async function deletePortfolio(id) {
  const { data } = await api.delete('/portfolio', { data: { id } })
  return data
}