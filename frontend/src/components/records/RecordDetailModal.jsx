// src/components/records/RecordDetailModal.jsx
import React from 'react';

export default function RecordDetailModal({ pedido, onClose, formatearDinero }) {
  if (!pedido) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden border border-gray-100 text-left">
        <div className="bg-[#4a3728] text-white p-4 flex justify-between items-center">
          <div>
            <h4 className="font-bold text-base">Detalles del Historial</h4>
            <p className="text-xs text-amber-200/80 font-mono mt-0.5">{pedido.codigo}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-white/70 hover:text-white font-medium text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-5 max-h-[26rem] overflow-y-auto">
          <div className="mb-4 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Atendido a</span>
            <p className="text-gray-800 font-semibold text-sm">{pedido.cliente}</p>
          </div>

          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Productos en la orden</span>
          <div className="space-y-2.5 divide-y divide-gray-100">
            {pedido.detalles.map((item) => (
              <div key={item.id} className="flex justify-between items-center pt-2.5 first:pt-0">
                <div>
                  <p className="text-gray-800 font-medium text-sm">
                    {item.Producto_Nombre || `Producto #${item.Producto_ID}`}
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">
                    {item.Cantidad} unidad{item.Cantidad > 1 ? 'es' : ''} x {formatearDinero(item.PrecioUnitario)}
                  </p>
                </div>
                <p className="text-gray-700 font-semibold text-sm">{formatearDinero(item.Subtotal)}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 mt-5 pt-3.5 space-y-1.5 text-xs text-gray-500">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="text-gray-700 font-medium">{formatearDinero(pedido.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Impuesto (7%):</span>
              <span className="text-gray-700 font-medium">{formatearDinero(pedido.impuesto)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-800 font-bold border-t border-dashed border-gray-200 pt-2.5 mt-1">
              <span>Total Neto:</span>
              <span className="text-[#4a3728]">{formatearDinero(pedido.total)}</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 px-4 py-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-white border border-gray-300 text-gray-700 px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cerrar Ventana
          </button>
        </div>
      </div>
    </div>
  );
}