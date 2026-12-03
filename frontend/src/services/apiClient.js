// src/services/apiClient.js
import { API_BASE_URL } from '../config/appConfig';

export const apiClient = async (endpoint, { body, headers, ...customConfig } = {}) => {
  const token = localStorage.getItem('token') || localStorage.getItem('access_token');

  const defaultHeaders = {};

  if (!(body instanceof FormData)) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    method: customConfig.method || (body ? 'POST' : 'GET'),
    headers: {
      ...defaultHeaders,
      ...headers,
    },
    ...customConfig,
  };

  if (body) {
    config.body = body instanceof FormData ? body : JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (response.status === 401) {
      localStorage.clear();
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.detail || errorData.message || `Error ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    }

    if (response.status === 204) return true;

    return await response.json();
  } catch (error) {
    console.error(`API Error [${config.method} ${endpoint}]:`, error.message);
    throw error;
  }
};