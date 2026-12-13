// src/services/productos.js
import { apiClient } from './apiClient';

export const productosService = {
  getAll: async (filtros = {}) => {
    const params = new URLSearchParams();
    if (filtros.busqueda) params.append('busqueda', filtros.busqueda);
    if (filtros.categoria) params.append('categoria', filtros.categoria);
    if (filtros.solo_disponibles !== undefined) params.append('solo_disponibles', filtros.solo_disponibles);
    const query = params.toString();
    return await apiClient(`/productos/${query ? `?${query}` : ''}`);
  },
  create: (data) => apiClient('/productos/', { body: data }),
  update: (id, data) => apiClient(`/productos/${id}`, { method: 'PATCH', body: data }),
  updateStock: (id, data) => apiClient(`/productos/${id}/stock`, { method: 'PATCH', body: data }),
  delete: (id) => apiClient(`/productos/${id}`, { method: 'DELETE' }),
  uploadImage: (id, archivo) => {
    const formData = new FormData();
    formData.append('file', archivo);
    return apiClient(`/productos/${id}/imagen`, { body: formData });
  },
};