// src/components/orders/OrderDetailsModal.jsx
import React, { useEffect } from 'react';
import Button from '../ui/Button';

export default function OrderDetailsModal({ pedido, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!pedido) return null;

  const formatearDinero = (val) => `$${(parseFloat(val) || 0).toFixed(2)}`;

  return (
    <div 
      className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden border border-gray-100 text-left"
        onClick={(e) => e.stopPropagation()} // Evita que se cierre al hacer clic dentro
      >
        {/* Header Modal */}
        <div className="bg-[#4a3728] text-white p-4 flex justify-between items-center">
          <div>
            <h4 className="font-bold text-base">Detalles de la Orden</h4>
            <p className="text-xs text-amber-200/80 font-mono mt-0.5">{pedido.NumPedido}</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-white/70 hover:text-white font-medium text-lg cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Body Modal */}
        <div className="p-5 max-h-[26rem] overflow-y-auto">
          <div className="mb-4 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Atendido a</span>
            <p className="text-gray-800 font-semibold text-sm">
              {pedido.Cliente_Nombre || `Cliente #${pedido.Cliente_ID}`}
            </p>
          </div>

          {pedido.Notas && (
            <p className="mb-4 text-xs text-gray-500 bg-amber-50 border border-amber-100 rounded-lg p-2.5">
              📝 {pedido.Notas}
            </p>
          )}

          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Productos en la orden</span>
          
          <div className="space-y-2.5 divide-y divide-gray-100">
            {(!pedido.detalles || pedido.detalles.length === 0) ? (
              <p className="text-xs text-gray-400 italic py-2">No se encontraron productos registrados en este pedido.</p>
            ) : (
              pedido.detalles.map((item) => (
                <div key={item.id || item.Producto_ID} className="flex justify-between items-center pt-2.5 first:pt-0">
                  <div>
                    <p className="text-gray-800 font-medium text-sm">
                      {item.Producto_Nombre || `Producto #${item.Producto_ID}`}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {item.Cantidad} unidad{item.Cantidad > 1 ? 'es' : ''} x {formatearDinero(item.PrecioUnitario)}
                      {item.Notas && (
                        <span className="block text-amber-700">📝 {item.Notas}</span>
                      )}
                    </p>
                  </div>
                  <p className="text-gray-700 font-semibold text-sm">{formatearDinero(item.Subtotal)}</p>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-gray-200 mt-5 pt-3.5 space-y-1.5 text-xs text-gray-500">
            <div className="flex justify-between"><span>Subtotal:</span><span className="text-gray-700 font-medium">{formatearDinero(pedido.Subtotal)}</span></div>
            <div className="flex justify-between"><span>Impuesto:</span><span className="text-gray-700 font-medium">{formatearDinero(pedido.Impuesto)}</span></div>
            <div className="flex justify-between text-sm text-gray-800 font-bold border-t border-dashed border-gray-200 pt-2.5 mt-1">
              <span>Total Neto:</span><span className="text-gray-900">{formatearDinero(pedido.PrecioTotal)}</span>
            </div>
          </div>
        </div>

        {/* Footer Modal */}
        <div className="bg-gray-50 px-4 py-3 border-t border-gray-100 flex justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cerrar Ventana
          </Button>
        </div>
      </div>
    </div>
  );
}