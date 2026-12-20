// src/components/client/ProductSheet.jsx — hoja inferior (móvil) / modal (desktop) con notas del producto
import { useEffect, useState } from 'react';
import QuantityStepper from '../common/QuantityStepper';
import Icon from '../ui/Icon';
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
    <div className="fixed inset-0 z-[60] bg-cafe-ink/60 flex items-end md:items-center justify-center animate-fadeIn" onClick={onClose}>
      <div
        className="bg-white w-full md:max-w-md rounded-t-2xl md:rounded-xl max-h-[92dvh] overflow-y-auto animate-sheetUp shadow-float"
        onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={producto.nombre}
      >
        <div className="h-52 sm:h-60 bg-cafe-mist relative">
          <img src={producto.imagen} alt={producto.nombre} className="w-full h-full object-cover" />
          <button onClick={onClose} aria-label="Cerrar" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-cafe-ink shadow-card flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <p className="text-xs font-medium text-cafe-brand">{producto.categoria}</p>
            <h2 className="text-2xl font-semibold tracking-tight text-cafe-ink mt-0.5">{producto.nombre}</h2>
            <p className="text-sm text-stone-500 mt-2 leading-relaxed">{producto.descripcion}</p>
            <div className="mt-3 flex items-center justify-between">
              <p className="font-semibold text-cafe-ink text-xl tabular-nums">{formatearDinero(producto.precio)}</p>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 ring-1 ring-inset ring-emerald-200 px-2.5 py-1 rounded-full">Disponible · {producto.stock}</span>
            </div>
          </div>
          <div>
            <label htmlFor="notas" className="block text-sm font-medium text-cafe-oscuro mb-1.5">Nota para este producto</label>
            <textarea
              id="notas" rows={2} maxLength={255} value={notas} onChange={(e) => setNotas(e.target.value)}
              placeholder="Ej. Sin azúcar, leche de avena, extra caliente…"
              className="w-full px-3.5 py-2.5 rounded-lg border border-cafe-sand bg-white text-sm placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 resize-none"
            />
            <p className="text-xs text-stone-400 mt-1 text-right tabular-nums">{notas.length}/255</p>
          </div>
        </div>
        <div className="sticky bottom-0 bg-white border-t border-cafe-sand px-5 py-3 flex items-center justify-between gap-3" style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}>
          <QuantityStepper value={cantidad} onChange={setCantidad} max={max} />
          <button
            onClick={() => onAgregar(producto, cantidad, notas)}
            className="flex-1 bg-cafe-brand hover:bg-cafe-deep text-white font-semibold text-sm px-4 py-3 rounded-lg active:scale-[0.98] transition cursor-pointer"
          >
            Agregar · {formatearDinero(producto.precio * cantidad)}
          </button>
        </div>
      </div>
    </div>
  );
}
