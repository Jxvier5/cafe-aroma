// src/utils/validators.js
import { BRAND } from '../config/brandConfig';

export const esEmailValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// Devuelve '' si es válida, o el mensaje de error 
export const validarPassword = (p) => {
  if (p.length < BRAND.passwordMinLength) return `Mínimo ${BRAND.passwordMinLength} caracteres.`;
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return 'Debe incluir letras y números.';
  return '';
};