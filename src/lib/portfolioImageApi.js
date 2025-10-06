import api from './axios';

// Get all portfolio images with optional filters
export const getPortfolioImages = async (params = {}) => {
  const response = await api.get('/portfolio_images/', { params });
  return response.data;
};

// Get portfolio images by portfolio ID
export const getPortfolioImagesByPortfolioId = async (portfolioId) => {
  const response = await api.get(`/portfolio_images/?portfolio_id=${portfolioId}`);
  return response.data;
};

// Get single portfolio image by ID
export const getPortfolioImageById = async (id) => {
  const response = await api.get(`/portfolio_images/?id=${id}`);
  return response.data;
};

// Create new portfolio image
export const createPortfolioImage = async (formData) => {
  const response = await api.post('/portfolio_images/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Update portfolio image
export const updatePortfolioImage = async (id, data) => {
  const response = await api.put(`/portfolio_images/`, {
    id,
    ...data
  });
  return response.data;
};

// Delete portfolio image
export const deletePortfolioImage = async (id) => {
  const response = await api.delete('/portfolio_images/', {
    data: { id }
  });
  return response.data;
};

// Set primary image
export const setPrimaryImage = async (id) => {
  const response = await api.put('/portfolio_images/', {
    id,
    is_primary: 1
  });
  return response.data;
};

// Update display order
export const updateDisplayOrder = async (id, displayOrder) => {
  const response = await api.put('/portfolio_images/', {
    id,
    display_order: displayOrder
  });
  return response.data;
};