// src/utils/formatters.js
export const formatearDinero = (val) => 
  (!val || isNaN(val) ? '$0.00' : `$${parseFloat(val).toFixed(2)}`);

export const formatearFecha = (fechaISO) => {
  if (!fechaISO) return 'Sin fecha';
  return new Date(fechaISO).toLocaleDateString('es-ES', {
    day: '2-digit', 
    month: 'short', 
    hour: '2-digit', 
    minute: '2-digit',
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
  detalles: p.detalles || []
});