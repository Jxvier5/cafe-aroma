// src/services/pedidos.js
import { apiClient } from './apiClient';

export const pedidosService = {
  getAll: async () => {
    return await apiClient('/pedidos/');
  },

  updateEstado: async (pedidoId, nuevoEstado) => {
    return await apiClient(`/pedidos/${pedidoId}/estado`, {
      method: 'PATCH',
      body: { estado: nuevoEstado },
    });
  },

  getVentasHoy: async () => {
    return await apiClient('/pedidos/ventas-hoy');
  },
};