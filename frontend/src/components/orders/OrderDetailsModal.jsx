// src/components/orders/OrderDetailsModal.jsx
import React, { useEffect } from 'react';
import Button from '../ui/Button';
import Icon from '../ui/Icon';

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
      className="fixed inset-0 bg-cafe-ink/55 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl shadow-float max-w-md w-full overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()} // Evita que se cierre al hacer clic dentro
      >
        {/* Header Modal */}
        <div className="px-5 py-4 flex justify-between items-start border-b border-cafe-sand">
          <div>
            <h4 className="font-semibold text-cafe-ink text-base">Detalles de la orden</h4>
            <p className="text-sm text-stone-500 font-mono mt-0.5">{pedido.NumPedido}</p>
          </div>
          <button 
            onClick={onClose} 
            aria-label="Cerrar"
            className="w-8 h-8 -mr-1.5 -mt-1 flex items-center justify-center rounded-lg text-stone-400 hover:text-cafe-ink hover:bg-cafe-mist cursor-pointer transition-colors"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {/* Body Modal */}
        <div className="p-5 max-h-[26rem] overflow-y-auto">
          <div className="mb-4">
            <span className="text-xs text-stone-500 block">Atendido a</span>
            <p className="text-cafe-ink font-medium text-sm mt-0.5">
              {pedido.Cliente_Nombre || `Cliente #${pedido.Cliente_ID}`}
            </p>
          </div>

          {pedido.Notas && (
            <p className="mb-4 text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3 flex gap-2">
              <Icon name="note" className="w-4 h-4 mt-0.5 shrink-0" /> <span>{pedido.Notas}</span>
            </p>
          )}

          <span className="text-xs text-stone-500 block mb-2">Productos en la orden</span>
          
          <div className="divide-y divide-cafe-sand/70 border-y border-cafe-sand/70">
            {(!pedido.detalles || pedido.detalles.length === 0) ? (
              <p className="text-sm text-stone-400 py-3">No se encontraron productos registrados en este pedido.</p>
            ) : (
              pedido.detalles.map((item) => (
                <div key={item.id || item.Producto_ID} className="flex justify-between items-start gap-3 py-3">
                  <div className="min-w-0">
                    <p className="text-cafe-ink font-medium text-sm">
                      {item.Producto_Nombre || `Producto #${item.Producto_ID}`}
                    </p>
                    <p className="text-stone-500 text-xs mt-0.5">
                      {item.Cantidad} unidad{item.Cantidad > 1 ? 'es' : ''} x {formatearDinero(item.PrecioUnitario)}
                    </p>
                    {item.Notas && (
                      <p className="text-xs text-amber-800 mt-1">Nota: {item.Notas}</p>
                    )}
                  </div>
                  <p className="text-cafe-ink font-semibold text-sm tabular-nums">{formatearDinero(item.Subtotal)}</p>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 space-y-1.5 text-sm text-stone-500">
            <div className="flex justify-between"><span>Subtotal</span><span className="text-cafe-oscuro tabular-nums">{formatearDinero(pedido.Subtotal)}</span></div>
            <div className="flex justify-between"><span>Impuesto</span><span className="text-cafe-oscuro tabular-nums">{formatearDinero(pedido.Impuesto)}</span></div>
            <div className="flex justify-between text-base text-cafe-ink font-semibold pt-2 mt-1 border-t border-cafe-sand">
              <span>Total neto</span><span className="tabular-nums">{formatearDinero(pedido.PrecioTotal)}</span>
            </div>
          </div>
        </div>

        {/* Footer Modal */}
        <div className="bg-cafe-crema px-5 py-3 border-t border-cafe-sand flex justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cerrar ventana
          </Button>
        </div>
      </div>
    </div>
  );
}
