// src/views/client/CartView.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { BRAND } from '../../config/brandConfig';
import { formatearDinero } from '../../utils/formatters';
import QuantityStepper from '../../components/common/QuantityStepper';
import Icon from '../../components/ui/Icon';

export default function CartView() {
  const { lineas, subtotal, impuesto, total, cambiarCantidad, cambiarNotas, quitar, vaciar } = useCart();
  const navigate = useNavigate();

  if (lineas.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-cafe-mist text-stone-500 flex items-center justify-center">
          <Icon name="cart" className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight mt-5 text-cafe-ink">Tu carrito está vacío</h1>
        <p className="text-sm text-stone-500 mt-1.5">Agrega algo delicioso del menú.</p>
        <Link to="/menu" className="inline-block mt-6 bg-cafe-brand hover:bg-cafe-deep transition-colors text-white px-7 py-3 rounded-full font-semibold text-sm">Ver el menú</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-2 space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-cafe-brand">Pick-up</p>
          <h1 className="text-3xl font-semibold tracking-tight text-cafe-ink">Tu carrito</h1>
        </div>
        <button onClick={() => window.confirm('¿Vaciar el carrito?') && vaciar()} className="text-sm font-medium text-stone-500 hover:text-red-600 transition-colors cursor-pointer">Vaciar carrito</button>
      </div>

      <ul className="space-y-3">
        {lineas.map((l) => (
          <li key={l.lineId} className="bg-white rounded-xl border border-cafe-sand shadow-card p-3.5 space-y-3">
            <div className="flex gap-3.5">
              <img src={l.imagen} alt="" className="w-[4.5rem] h-[4.5rem] rounded-lg object-cover bg-cafe-mist shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[15px] text-cafe-ink truncate">{l.nombre}</p>
                <p className="text-sm text-stone-500 mt-0.5">{formatearDinero(l.precio)} c/u</p>
                {l.notas && <p className="text-xs text-cafe-deep mt-1 line-clamp-1">Nota: {l.notas}</p>}
              </div>
              <p className="font-semibold text-cafe-ink text-[15px] tabular-nums">{formatearDinero(l.precio * l.cantidad)}</p>
            </div>
            <input
              type="text" maxLength={255} value={l.notas} onChange={(e) => cambiarNotas(l.lineId, e.target.value)}
              placeholder="Notas (sin azúcar, extra shot…)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-cafe-sand bg-white text-sm placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15"
            />
            <div className="flex items-center justify-between">
              <QuantityStepper value={l.cantidad} onChange={(n) => cambiarCantidad(l.lineId, n)} max={Math.min(BRAND.maxQtyPerLine, l.stock ?? BRAND.maxQtyPerLine)} />
              <button onClick={() => quitar(l.lineId)} className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-red-600 transition-colors cursor-pointer">
                <Icon name="trash" className="w-4 h-4" /> Quitar
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="bg-white rounded-xl border border-cafe-sand shadow-card p-5 space-y-2.5 text-sm">
        <div className="flex justify-between text-stone-600"><span>Subtotal</span><span className="tabular-nums">{formatearDinero(subtotal)}</span></div>
        <div className="flex justify-between text-stone-600"><span>{BRAND.taxLabel}</span><span className="tabular-nums">{formatearDinero(impuesto)}</span></div>
        <div className="flex justify-between font-semibold text-lg text-cafe-ink border-t border-cafe-sand pt-3"><span>Total estimado</span><span className="text-cafe-deep tabular-nums">{formatearDinero(total)}</span></div>
        <p className="text-xs text-stone-400">El total final lo confirma el servidor al enviar el pedido.</p>
      </div>

      <button onClick={() => navigate('/checkout')} className="w-full bg-cafe-brand hover:bg-cafe-deep text-white py-3.5 rounded-full font-semibold text-sm shadow-card active:scale-[0.99] transition cursor-pointer">
        Proceder al pago · {formatearDinero(total)}
      </button>
    </div>
  );
}
