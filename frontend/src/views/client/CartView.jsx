// src/views/client/CartView.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { BRAND } from '../../config/brandConfig';
import { formatearDinero } from '../../utils/formatters';
import QuantityStepper from '../../components/common/QuantityStepper';

export default function CartView() {
  const { lineas, subtotal, impuesto, total, cambiarCantidad, cambiarNotas, quitar, vaciar } = useCart();
  const navigate = useNavigate();

  if (lineas.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center">
        <div className="mx-auto w-20 h-20 rounded-3xl bg-cafe-sand text-cafe-dark flex items-center justify-center shadow-card">
          <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M5 7h15l-1.4 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.5L5.2 4.8H3" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="font-display text-3xl mt-5 text-cafe-ink">Tu carrito está vacío</h1>
        <p className="text-sm text-stone-500 mt-1">Agrega algo delicioso del menú.</p>
        <Link to="/menu" className="inline-block mt-6 bg-cafe-brand text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-cafe-dark transition">Ver el menú</Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-2 space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-cafe-brand">Pick-up</p>
          <h1 className="font-display text-3xl text-cafe-ink">Tu carrito</h1>
        </div>
        <button onClick={() => window.confirm('¿Vaciar el carrito?') && vaciar()} className="text-xs font-bold text-red-600 cursor-pointer">Vaciar</button>
      </div>

      <ul className="space-y-3">
        {lineas.map((l) => (
          <li key={l.lineId} className="bg-cafe-foam rounded-[1.35rem] shadow-card p-3.5 space-y-3">
            <div className="flex gap-3">
              <img src={l.imagen} alt="" className="w-[4.5rem] h-[4.5rem] rounded-2xl object-cover bg-cafe-sand shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-cafe-ink truncate">{l.nombre}</p>
                <p className="text-xs text-stone-500 mt-0.5">{formatearDinero(l.precio)} c/u</p>
                {l.notas && <p className="text-[11px] text-cafe-brand mt-1 line-clamp-1">Nota: {l.notas}</p>}
              </div>
              <p className="font-extrabold text-cafe-dark text-sm">{formatearDinero(l.precio * l.cantidad)}</p>
            </div>
            <input
              type="text" maxLength={255} value={l.notas} onChange={(e) => cambiarNotas(l.lineId, e.target.value)}
              placeholder="Notas (sin azúcar, extra shot…)"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-cafe-sand bg-white text-xs focus:outline-none focus:ring-2 focus:ring-cafe-brand/30"
            />
            <div className="flex items-center justify-between">
              <QuantityStepper value={l.cantidad} onChange={(n) => cambiarCantidad(l.lineId, n)} max={Math.min(BRAND.maxQtyPerLine, l.stock ?? BRAND.maxQtyPerLine)} />
              <button onClick={() => quitar(l.lineId)} className="text-xs font-bold text-stone-400 hover:text-red-600 cursor-pointer">Quitar</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="bg-cafe-foam rounded-[1.35rem] shadow-card p-5 space-y-2 text-sm">
        <div className="flex justify-between text-stone-600"><span>Subtotal</span><span>{formatearDinero(subtotal)}</span></div>
        <div className="flex justify-between text-stone-600"><span>{BRAND.taxLabel}</span><span>{formatearDinero(impuesto)}</span></div>
        <div className="flex justify-between font-extrabold text-lg text-cafe-ink border-t border-dashed border-cafe-sand pt-3"><span>Total estimado</span><span>{formatearDinero(total)}</span></div>
        <p className="text-[11px] text-stone-400">El total final lo confirma el servidor al enviar el pedido.</p>
      </div>

      <button onClick={() => navigate('/checkout')} className="w-full bg-cafe-brand hover:bg-cafe-dark text-white py-4 rounded-full font-extrabold text-sm shadow-float active:scale-[0.99] transition cursor-pointer">
        Proceder al pago · {formatearDinero(total)}
      </button>
    </div>
  );
}
