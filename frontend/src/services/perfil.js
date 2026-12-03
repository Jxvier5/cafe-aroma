// src/services/perfil.js
import { apiClient } from './apiClient';
import { API_BASE_URL } from '../config/appConfig';

export const formatearUrlImagen = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const baseUrlClean = API_BASE_URL.replace(/\/api\/?$/, '');
  return `${baseUrlClean}${url.startsWith('/') ? '' : '/'}${url}`;
};

export const obtenerPerfil = async () => {
  return await apiClient('/usuarios/perfil');
};

export const actualizarPerfil = async ({ nombre, email, telefono }) => {
  return await apiClient('/usuarios/perfil', {
    method: 'PUT',
    body: {
      nombre: nombre?.trim(),
      email: email?.trim(),
      telefono: telefono?.trim() || null,
    },
  });
};

export const cambiarContrasena = async ({ contrasena_actual, contrasena_nueva }) => {
  return await apiClient('/usuarios/perfil/cambiar-password', {
    method: 'PUT',
    body: { contrasena_actual, contrasena_nueva },
  });
};