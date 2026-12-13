// src/utils/imagenes.js
import { API_BASE_URL } from '../config/appConfig';
import { BRAND } from '../config/brandConfig';

export const formatearUrlImagen = (url) => {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  const base = API_BASE_URL.replace(/\/api\/?$/, '');
  return `${base}${url.startsWith('/') ? '' : '/'}${url}`;
};

export const imagenProducto = (foto) => formatearUrlImagen(foto) || BRAND.placeholderImage;