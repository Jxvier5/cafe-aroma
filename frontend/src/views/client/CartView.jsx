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
      <div className="max-w-md mx-auto py-12 text-center">
        <div className="text-6xl">🛒</div>
        <h1 className="text-xl font-extrabold mt-4 text-stone-900">Tu carrito está vacío</h1>
        <p className="text-sm text-stone-500 mt-1">Agrega algo delicioso del menú.</p>
        <Link to="/menu" className="inline-block mt-6 bg-amber-950 text-white px-7 py-3 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-amber-800 transition">Ver el menú</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-4 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-stone-900">Tu carrito</h1>
        <button onClick={() => window.confirm('¿Vaciar el carrito?') && vaciar()} className="text-xs font-bold text-red-600 cursor-pointer">Vaciar</button>
      </div>

      <ul className="space-y-3">
        {lineas.map((l) => (
          <li key={l.lineId} className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
            <div className="flex gap-3">
              <img src={l.imagen} alt="" className="w-16 h-16 rounded-full object-cover bg-stone-100 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-extrabold text-sm text-stone-900 truncate">{l.nombre}</p>
                <p className="text-xs text-stone-500">{formatearDinero(l.precio)} c/u</p>
              </div>
              <p className="font-black text-amber-950 text-sm">{formatearDinero(l.precio * l.cantidad)}</p>
            </div>
            <input
              type="text" maxLength={255} value={l.notas} onChange={(e) => cambiarNotas(l.lineId, e.target.value)}
              placeholder="Notas (sin azúcar, extra shot…)"
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-800"
            />
            <div className="flex items-center justify-between">
              <QuantityStepper value={l.cantidad} onChange={(n) => cambiarCantidad(l.lineId, n)} max={Math.min(BRAND.maxQtyPerLine, l.stock ?? BRAND.maxQtyPerLine)} />
              <button onClick={() => quitar(l.lineId)} className="text-xs font-bold text-stone-500 hover:text-red-600 cursor-pointer">🗑️ Quitar</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="bg-stone-50 rounded-2xl border border-stone-200 p-5 space-y-2 text-sm">
        <div className="flex justify-between text-stone-600"><span>Subtotal</span><span>{formatearDinero(subtotal)}</span></div>
        <div className="flex justify-between text-stone-600"><span>{BRAND.taxLabel}</span><span>{formatearDinero(impuesto)}</span></div>
        <div className="flex justify-between font-black text-base text-stone-900 border-t border-dashed border-stone-300 pt-3"><span>Total estimado</span><span>{formatearDinero(total)}</span></div>
        <p className="text-[11px] text-stone-400">El total final lo confirma el servidor al enviar el pedido.</p>
      </div>

      <button onClick={() => navigate('/checkout')} className="w-full bg-amber-950 hover:bg-amber-800 text-white py-4 rounded-full font-extrabold text-sm uppercase tracking-wider shadow-lg active:scale-[0.99] transition cursor-pointer">
        Proceder al pago
      </button>
    </div>
  );
}