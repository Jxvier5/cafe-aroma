// src/services/usuarios.js
import { apiClient } from './apiClient';

export const usuariosService = {
  getAll: () => apiClient('/usuarios/'),
  create: (datos) => apiClient('/usuarios/', { body: datos }),
  update: (id, datos) => apiClient(`/usuarios/${id}`, { method: 'PATCH', body: datos }),
};