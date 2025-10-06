import api from '@/lib/axios'

export async function listPortfolioImages(params = {}) {
  const { data } = await api.get('/portfolio-images', { params })
  return data
}

export async function createPortfolioImage(payload) {
  // Support file upload (single image) or multiple files under `images`
  if (payload?.image instanceof File || (Array.isArray(payload?.images) && payload.images.some((f) => f instanceof File))) {
    const fd = new FormData()
    if (payload.portfolio_id != null) fd.append('portfolio_id', String(payload.portfolio_id))
    if (payload.image instanceof File) {
      fd.append('image', payload.image)
    }
    if (Array.isArray(payload.images)) {
      payload.images.forEach((f) => {
        if (f instanceof File) fd.append('images[]', f)
      })
    }
    if (payload.primary_index != null) fd.append('primary_index', String(payload.primary_index))
    if (payload.is_primary != null) fd.append('is_primary', String(Boolean(payload.is_primary)))
    const { data } = await api.post('/portfolio-images', fd)
    return data
  }
  // JSON payload (URL string or array of URLs)
  const body = {
    portfolio_id: payload?.portfolio_id,
    image: payload?.image,
    images: payload?.images,
    is_primary: payload?.is_primary,
    primary_index: payload?.primary_index,
  }
  const { data } = await api.post('/portfolio-images', body)
  return data
}

export async function updatePortfolioImage(payload) {
  if (payload?.id == null) throw new Error('Portfolio image ID is required for update')
  // If a new file is provided, send multipart/form-data via PUT
  if (payload?.image instanceof File) {
    const fd = new FormData()
    fd.append('portfolio_id', String(payload.portfolio_id ?? ''))
    fd.append('image', payload.image)
    if (payload.is_primary != null) fd.append('is_primary', String(Boolean(payload.is_primary)))
    const { data } = await api.put(`/portfolio-images/${payload.id}`, fd)
    return data
  }
  // Otherwise, send JSON
  const body = {
    id: payload.id,
    portfolio_id: payload.portfolio_id,
    image: payload.image, // existing image path or URL
    is_primary: payload.is_primary,
  }
  const { data } = await api.put(`/portfolio-images/${payload.id}`, body)
  return data
}

export async function deletePortfolioImage(id) {
  // Send ID in JSON body to align with backend DELETE handler that supports body payload
  const { data } = await api.delete('/portfolio-images', { data: { id } })
  return data
}