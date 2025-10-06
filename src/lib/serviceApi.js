import api from '@/lib/axios'

export async function listServices(params = {}) {
  const { data } = await api.get('/services', { params })
  return data
}

export async function createService(payload) {
  if (payload?.image instanceof File) {
    const fd = new FormData()
    fd.append('name', payload.name ?? '')
    fd.append('description', payload.description ?? '')
    fd.append('image', payload.image)
    const { data } = await api.post('/services', fd)
    return data
  }
  const { data } = await api.post('/services', payload)
  return data
}

export async function updateService(payload) {
  // Send FormData if image file present
  if (payload?.image instanceof File) {
    const fd = new FormData()
    if (payload.id != null) fd.append('id', String(payload.id))
    fd.append('name', payload.name ?? '')
    fd.append('description', payload.description ?? '')
    fd.append('image', payload.image)
    // Use method override to avoid PHP limitations with PUT + multipart/form-data
    fd.append('_method', 'PUT')
    const { data } = await api.post('/services', fd)
    return data
  }
  const { data } = await api.put('/services', payload)
  return data
}

export async function deleteService(id) {
  const { data } = await api.delete('/services', { data: { id } })
  return data
}