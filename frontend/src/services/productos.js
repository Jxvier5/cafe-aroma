// src/services/productos.js
import { apiClient } from './apiClient';

export const productosService = {
  getAll: async (filtros = {}) => {
    const params = new URLSearchParams();
    if (filtros.busqueda) params.append('busqueda', filtros.busqueda);
    if (filtros.categoria) params.append('categoria', filtros.categoria);
    if (filtros.solo_disponibles !== undefined) {
      params.append('solo_disponibles', filtros.solo_disponibles);
    }

    const query = params.toString();
    return await apiClient(`/productos/${query ? `?${query}` : ''}`);
  },

  create: async (productoData) => {
    return await apiClient('/productos/', {
      body: productoData,
    });
  },

  update: async (id, productoData) => {
    return await apiClient(`/productos/${id}`, {
      method: 'PUT',
      body: productoData,
    });
  },

  delete: async (id) => {
    return await apiClient(`/productos/${id}`, {
      method: 'DELETE',
    });
  },

  uploadImage: async (id, archivoImagen) => {
    const formData = new FormData();
    formData.append('file', archivoImagen);

    return await apiClient(`/productos/${id}/imagen`, {
      body: formData,
    });
  },
};