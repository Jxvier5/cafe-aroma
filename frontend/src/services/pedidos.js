// src/services/pedidos.js
import { apiClient } from './apiClient';

export const pedidosService = {
  getAll: ({ activos = false } = {}) => apiClient(`/pedidos/${activos ? '?activos=true' : ''}`),
  getMisPedidos: () => apiClient('/pedidos/mis-pedidos'),
  getVentasHoy: () => apiClient('/pedidos/ventas-hoy'),
  crear: ({ detalles, Notas }) => apiClient('/pedidos/', { body: { detalles, Notas } }),
  updateEstado: (id, estado) => apiClient(`/pedidos/${id}/estado`, { method: 'PATCH', body: { estado } }),
};