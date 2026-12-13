// src/components/client/ProductSheet.jsx — hoja inferior (móvil) / modal (desktop) con notas del producto
import { useEffect, useState } from 'react';
import QuantityStepper from '../common/QuantityStepper';
import { BRAND } from '../../config/brandConfig';
import { formatearDinero } from '../../utils/formatters';

export default function ProductSheet({ producto, onClose, onAgregar }) {
  const [cantidad, setCantidad] = useState(1);
  const [notas, setNotas] = useState('');
  const max = Math.min(BRAND.maxQtyPerLine, producto.stock);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 flex items-end md:items-center justify-center" onClick={onClose}>
      <div
        className="bg-white w-full md:max-w-md rounded-t-3xl md:rounded-3xl max-h-[92dvh] overflow-y-auto animate-sheetUp"
        onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={producto.nombre}
      >
        <div className="h-48 bg-stone-100 relative">
          <img src={producto.imagen} alt={producto.nombre} className="w-full h-full object-cover" />
          <button onClick={onClose} aria-label="Cerrar" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-stone-700 font-bold cursor-pointer">✕</button>
        </div>
        <div className="p-5 space-y-4" style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}>
          <div>
            <h2 className="font-black text-xl text-stone-900">{producto.nombre}</h2>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">{producto.descripcion}</p>
            <p className="font-black text-amber-950 text-lg mt-2">{formatearDinero(producto.precio)}</p>
          </div>
          <div>
            <label htmlFor="notas" className="block text-xs font-bold text-stone-600 mb-1">Personaliza tu pedido (opcional)</label>
            <textarea
              id="notas" rows={2} maxLength={255} value={notas} onChange={(e) => setNotas(e.target.value)}
              placeholder="Ej. Sin azúcar, leche de avena, extra caliente…"
              className="w-full px-4 py-3 rounded-2xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800 resize-none"
            />
          </div>
          <div className="flex items-center justify-between">
            <QuantityStepper value={cantidad} onChange={setCantidad} max={max} />
            <button
              onClick={() => onAgregar(producto, cantidad, notas)}
              className="bg-amber-950 hover:bg-amber-800 text-white font-extrabold text-sm px-6 py-3 rounded-full shadow-md active:scale-95 transition cursor-pointer"
            >
              Agregar · {formatearDinero(producto.precio * cantidad)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}