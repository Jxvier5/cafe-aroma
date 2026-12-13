// src/services/auth.js
import { apiClient, SESSION_KEYS } from './apiClient';

export const authService = {
  login: async (correo, contrasena) => {
    const data = await apiClient('/auth/login', { body: { Correo: correo, Contrasena: contrasena } });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user_name', data.user.Nombre);
    localStorage.setItem('user_role', data.user.Rol);
    return data;
  },

  register: (datos) => apiClient('/auth/register', { body: datos }),

  logout: () => SESSION_KEYS.forEach((k) => localStorage.removeItem(k)),

  subirFotoPerfil: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return await apiClient('/usuarios/perfil/foto', { body: formData });
  },

  subirFotoPortada: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return await apiClient('/usuarios/perfil/banner', { body: formData });
  },
};