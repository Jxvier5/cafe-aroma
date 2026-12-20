// src/components/records/RecordDetailModal.jsx
import React from 'react';
import Icon from '../ui/Icon';

export default function RecordDetailModal({ pedido, onClose, formatearDinero }) {
  if (!pedido) return null;

  return (
    <div className="fixed inset-0 bg-cafe-ink/55 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-float max-w-md w-full overflow-hidden text-left">
        <div className="px-5 py-4 flex justify-between items-start border-b border-cafe-sand">
          <div>
            <h4 className="font-semibold text-cafe-ink text-base">Detalles del historial</h4>
            <p className="text-sm text-stone-500 font-mono mt-0.5">{pedido.codigo}</p>
          </div>
          <button 
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 -mr-1.5 -mt-1 flex items-center justify-center rounded-lg text-stone-400 hover:text-cafe-ink hover:bg-cafe-mist cursor-pointer transition-colors"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[26rem] overflow-y-auto">
          <div className="mb-4">
            <span className="text-xs text-stone-500 block">Atendido a</span>
            <p className="text-cafe-ink font-medium text-sm mt-0.5">{pedido.cliente}</p>
          </div>

          <span className="text-xs text-stone-500 block mb-2">Productos en la orden</span>
          <div className="divide-y divide-cafe-sand/70 border-y border-cafe-sand/70">
            {pedido.detalles.map((item) => (
              <div key={item.id} className="flex justify-between items-center gap-3 py-3">
                <div>
                  <p className="text-cafe-ink font-medium text-sm">
                    {item.Producto_Nombre || `Producto #${item.Producto_ID}`}
                  </p>
                  <p className="text-stone-500 text-xs mt-0.5">
                    {item.Cantidad} unidad{item.Cantidad > 1 ? 'es' : ''} x {formatearDinero(item.PrecioUnitario)}
                  </p>
                </div>
                <p className="text-cafe-ink font-semibold text-sm tabular-nums">{formatearDinero(item.Subtotal)}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-1.5 text-sm text-stone-500">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-cafe-oscuro tabular-nums">{formatearDinero(pedido.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Impuesto (7%)</span>
              <span className="text-cafe-oscuro tabular-nums">{formatearDinero(pedido.impuesto)}</span>
            </div>
            <div className="flex justify-between text-base text-cafe-ink font-semibold pt-2 mt-1 border-t border-cafe-sand">
              <span>Total neto</span>
              <span className="tabular-nums">{formatearDinero(pedido.total)}</span>
            </div>
          </div>
        </div>

        <div className="bg-cafe-crema px-5 py-3 border-t border-cafe-sand flex justify-end">
          <button
            onClick={onClose}
            className="bg-white border border-cafe-sand text-cafe-oscuro px-4 py-2 rounded-lg text-sm font-semibold hover:bg-cafe-mist transition-colors cursor-pointer"
          >
            Cerrar ventana
          </button>
        </div>
      </div>
    </div>
  );
}
