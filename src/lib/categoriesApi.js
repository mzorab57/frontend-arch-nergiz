import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost/api-nergiz',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export async function listCategories() {
  const { data } = await api.get('/categories')
  return data
}

export async function createCategory(payload) {
  const { data } = await api.post('/categories', payload)
  return data
}

export async function updateCategory(payload) {
  const { data } = await api.put('/categories', payload)
  return data
}

export async function deleteCategory(id) {
  const { data } = await api.delete('/categories', { data: { id } })
  return data
}