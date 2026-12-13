// src/services/apiClient.js
import { API_BASE_URL } from '../config/appConfig';

const TIMEOUT_MS = 30000;
export const SESSION_KEYS = ['token', 'user_name', 'user_role'];

const mensajeDeError = (data, response) => {
  const d = data?.detail ?? data?.message;
  if (Array.isArray(d)) return d.map((e) => String(e.msg || '').replace(/^Value error, /, '')).join('. ');
  if (typeof d === 'string') return d;
  return `Error ${response.status}: ${response.statusText}`;
};

export const apiClient = async (endpoint, { body, headers, ...customConfig } = {}) => {
  const token = localStorage.getItem('token');
  const defaultHeaders = {};
  if (body && !(body instanceof FormData)) defaultHeaders['Content-Type'] = 'application/json';
  if (token) defaultHeaders.Authorization = `Bearer ${token}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  const config = {
    method: customConfig.method || (body ? 'POST' : 'GET'),
    headers: { ...defaultHeaders, ...headers },
    signal: controller.signal,
    ...customConfig,
  };
  if (body) config.body = body instanceof FormData ? body : JSON.stringify(body);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (response.status === 401 && token) {
      // Sesión vencida o cuenta desactivada: limpiamos SOLO la sesión (no el carrito)
      SESSION_KEYS.forEach((k) => localStorage.removeItem(k));
      window.dispatchEvent(new Event('auth:expired'));
    }
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(mensajeDeError(data, response));
    }
    if (response.status === 204) return true;
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('El servidor tardó demasiado en responder. Inténtalo de nuevo.');
    if (error instanceof TypeError) throw new Error('No se pudo conectar con el servidor. Revisa tu conexión.');
    throw error;
  } finally {
    clearTimeout(timer);
  }
};