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
    <div className="fixed inset-0 z-[60] bg-cafe-ink/55 backdrop-blur-[2px] flex items-end md:items-center justify-center" onClick={onClose}>
      <div
        className="bg-cafe-foam w-full md:max-w-md rounded-t-[1.75rem] md:rounded-[1.75rem] max-h-[92dvh] overflow-y-auto animate-sheetUp shadow-float"
        onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={producto.nombre}
      >
        <div className="h-56 sm:h-64 bg-cafe-sand relative">
          <img src={producto.imagen} alt={producto.nombre} className="w-full h-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-cafe-ink/50 to-transparent" />
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 h-1.5 w-10 rounded-full bg-white/80 md:hidden" />
          <button onClick={onClose} aria-label="Cerrar" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-cafe-dark font-bold shadow-card cursor-pointer">✕</button>
          <span className="absolute bottom-3 left-4 text-[11px] font-bold uppercase tracking-wider text-white">{producto.categoria}</span>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <h2 className="font-display text-2xl text-cafe-ink">{producto.nombre}</h2>
            <p className="text-sm text-stone-500 mt-1.5 leading-relaxed">{producto.descripcion}</p>
            <div className="mt-3 flex items-center justify-between">
              <p className="font-extrabold text-cafe-dark text-xl">{formatearDinero(producto.precio)}</p>
              <span className="text-[11px] font-bold text-cafe-sage bg-emerald-50 px-2.5 py-1 rounded-full">Disponible · {producto.stock}</span>
            </div>
          </div>
          <div>
            <label htmlFor="notas" className="block text-xs font-bold text-cafe-dark mb-1.5">Nota para este producto</label>
            <textarea
              id="notas" rows={2} maxLength={255} value={notas} onChange={(e) => setNotas(e.target.value)}
              placeholder="Ej. Sin azúcar, leche de avena, extra caliente…"
              className="w-full px-4 py-3 rounded-2xl border border-cafe-sand bg-white text-sm focus:outline-none focus:ring-2 focus:ring-cafe-brand/30 focus:border-cafe-brand resize-none"
            />
            <p className="text-[11px] text-stone-400 mt-1 text-right">{notas.length}/255</p>
          </div>
        </div>
        <div className="sticky bottom-0 bg-cafe-foam/95 backdrop-blur border-t border-cafe-sand px-5 py-3 flex items-center justify-between gap-3" style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}>
          <QuantityStepper value={cantidad} onChange={setCantidad} max={max} />
          <button
            onClick={() => onAgregar(producto, cantidad, notas)}
            className="flex-1 bg-cafe-brand hover:bg-cafe-dark text-white font-extrabold text-sm px-4 py-3.5 rounded-full shadow-card active:scale-[0.98] transition cursor-pointer"
          >
            Agregar · {formatearDinero(producto.precio * cantidad)}
          </button>
        </div>
      </div>
    </div>
  );
}
