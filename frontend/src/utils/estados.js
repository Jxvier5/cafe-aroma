// src/utils/estados.js
export const ESTADOS = ['Pendiente', 'Preparando', 'Listo', 'Entregado', 'Cancelado'];
export const ESTADOS_FINALES = ['Entregado', 'Cancelado'];
export const SIGUIENTES = {
  Pendiente: ['Preparando', 'Cancelado'],
  Preparando: ['Listo', 'Cancelado'],
  Listo: ['Entregado', 'Cancelado'],
  Entregado: [],
  Cancelado: [],
};
export const ICONO_ESTADO = {
  Pendiente: '⏳',
  Preparando: '👨‍🍳',
  Listo: '☕',
  Entregado: '✅',
  Cancelado: '❌',
};

export function esActivo(estado) {
  return !ESTADOS_FINALES.includes(estado);
}

export function varianteEstado(estado) {
  switch (estado) {
    case 'Pendiente':
      return 'warning';
    case 'Preparando':
      return 'info';
    case 'Listo':
      return 'primary';
    case 'Entregado':
      return 'success';
    case 'Cancelado':
      return 'danger';
    default:
      return 'default';
  }
}