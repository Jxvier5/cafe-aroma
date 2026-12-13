// src/utils/formatters.js
import { BRAND } from '../config/brandConfig';

export const formatearDinero = (val) => {
  const n = parseFloat(val);
  return `${BRAND.currency.symbol}${(Number.isFinite(n) ? n : 0).toFixed(2)}`;
};

export const formatearFecha = (fechaISO) => {
  if (!fechaISO) return 'Sin fecha';
  return new Date(fechaISO).toLocaleDateString(BRAND.locale, {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  });
};

export const parsePedido = (p) => ({
  id: p.id,
  codigo: String(p.NumPedido || `N° 00${p.id || ''}`),
  cliente: p.Cliente_Nombre || (p.Cliente_ID ? `Cliente #${p.Cliente_ID}` : 'Cliente Anónimo'),
  fecha: p.Fecha || '',
  total: parseFloat(p.PrecioTotal) || 0,
  subtotal: parseFloat(p.Subtotal) || 0,
  impuesto: parseFloat(p.Impuesto) || 0,
  estado: p.Estado || 'Pendiente',
  notas: p.Notas || '',
  detalles: p.detalles || [],
});