// src/views/client/CheckoutView.jsx — requiere sesión
import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useBranch } from '../../context/BranchContext';
import { pedidosService } from '../../services/pedidos';
import { BRAND } from '../../config/brandConfig';
import { formatearDinero } from '../../utils/formatters';
import Icon from '../../components/ui/Icon';

export default function CheckoutView() {
  const { lineas, subtotal, impuesto, total, vaciar } = useCart();
  const { nombre: nombreSesion } = useAuth();
  const { sucursal, abrirSelector } = useBranch();
  const [nombre, setNombre] = useState(nombreSesion);
  const [notas, setNotas] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [pedido, setPedido] = useState(null);

  if (pedido) {
    return (
      <div className="max-w-md mx-auto py-12 text-center space-y-4">
        <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 text-cafe-sage ring-1 ring-emerald-200 flex items-center justify-center">
          <Icon name="check" className="w-8 h-8" strokeWidth={2} />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-cafe-ink">¡Pedido recibido!</h1>
        <div className="bg-white rounded-xl border border-cafe-sand shadow-card px-5 py-4">
          <p className="text-sm text-stone-500">Número de pedido</p>
          <p className="font-mono text-2xl font-semibold text-cafe-ink mt-1">{pedido.NumPedido}</p>
        </div>
        <p className="text-sm text-stone-600">Total: <b className="text-cafe-ink">{formatearDinero(pedido.PrecioTotal)}</b> · Retiro en {sucursal.nombre}</p>
        <p className="text-sm text-stone-500">{BRAND.checkout.pickupNote}</p>
        <Link to="/mis-pedidos" className="inline-block mt-3 bg-cafe-brand hover:bg-cafe-deep transition-colors text-white px-7 py-3 rounded-full font-semibold text-sm">Seguir mi pedido</Link>
      </div>
    );
  }
  if (lineas.length === 0) return <Navigate to="/carrito" replace />;

  const confirmar = async (e) => {
    e.preventDefault();
    if (enviando) return;                       // evita doble envío
    const nombreLimpio = nombre.trim();
    if (nombreLimpio.length < 2) return setError('Escribe un nombre para identificar tu pedido.');
    setError('');
    setEnviando(true);
    try {
      const resumen = [`Nombre: ${nombreLimpio}`, `Sucursal: ${sucursal.nombre}`, notas.trim() && `Notas: ${notas.trim()}`]
        .filter(Boolean).join(' | ').slice(0, 500);
      const creado = await pedidosService.crear({
        detalles: lineas.map((l) => ({ Producto_ID: l.productoId, Cantidad: l.cantidad, Notas: l.notas || null })),
        Notas: resumen,
      });
      vaciar();
      setPedido(creado);
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  const campo = 'w-full px-3.5 py-3 border border-cafe-sand rounded-lg bg-white text-sm placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15';

  return (
    <form onSubmit={confirmar} className="max-w-5xl mx-auto py-2">
      <div className="mb-6">
        <p className="text-sm font-medium text-cafe-brand">Paso final</p>
        <h1 className="text-3xl font-semibold tracking-tight text-cafe-ink">Finalizar pedido</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_22rem] gap-5 items-start">
        <div className="bg-white p-5 md:p-6 rounded-xl border border-cafe-sand shadow-card space-y-5">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-cafe-oscuro mb-1.5">Nombre para el pedido</label>
            <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} placeholder={BRAND.checkout.namePlaceholder}
              className={campo} />
          </div>
          <div>
            <span className="block text-sm font-medium text-cafe-oscuro mb-1.5">Retiro en</span>
            <button type="button" onClick={abrirSelector} className="w-full text-left p-4 rounded-lg bg-cafe-crema border border-cafe-sand hover:border-stone-300 transition-colors cursor-pointer flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-orange-50 text-cafe-brand flex items-center justify-center shrink-0"><Icon name="store" className="w-5 h-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-cafe-ink">{sucursal.nombre}</span>
                <span className="block text-sm text-stone-500 mt-0.5">{sucursal.direccion}</span>
              </span>
              <span className="text-sm font-medium text-cafe-brand shrink-0">Cambiar sucursal</span>
            </button>
          </div>
          <div>
            <label htmlFor="notasPedido" className="block text-sm font-medium text-cafe-oscuro mb-1.5">Notas generales <span className="font-normal text-stone-400">(opcional)</span></label>
            <textarea id="notasPedido" rows={3} maxLength={300} value={notas} onChange={(e) => setNotas(e.target.value)}
              className={`${campo} resize-none`} />
          </div>
          <p className="text-sm text-stone-600 bg-cafe-crema border border-cafe-sand rounded-lg px-3.5 py-3 flex items-start gap-2.5">
            <Icon name="wallet" className="w-4 h-4 mt-0.5 text-stone-400 shrink-0" /> {BRAND.checkout.paymentNote}
          </p>
        </div>

        <div className="space-y-4 lg:sticky lg:top-24">
          <div className="bg-white rounded-xl border border-cafe-sand shadow-card p-5 text-sm space-y-2.5">
            <h2 className="font-semibold text-cafe-ink text-base mb-1">Resumen del pedido</h2>
            {lineas.map((l) => (
              <div key={l.lineId} className="flex justify-between text-stone-600 gap-3">
                <span className="truncate">{l.cantidad}× {l.nombre}{l.notas ? ` (${l.notas})` : ''}</span>
                <span className="shrink-0 tabular-nums text-cafe-oscuro">{formatearDinero(l.precio * l.cantidad)}</span>
              </div>
            ))}
            <div className="flex justify-between text-stone-500 border-t border-cafe-sand pt-3 mt-3"><span>Subtotal</span><span className="tabular-nums">{formatearDinero(subtotal)}</span></div>
            <div className="flex justify-between text-stone-500"><span>{BRAND.taxLabel}</span><span className="tabular-nums">{formatearDinero(impuesto)}</span></div>
            <div className="flex justify-between font-semibold text-lg text-cafe-ink pt-1"><span>Total</span><span className="text-cafe-deep tabular-nums">{formatearDinero(total)}</span></div>
          </div>

          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
              {error} <Link to="/carrito" className="underline font-semibold ml-1">Revisar carrito</Link>
            </div>
          )}

          <button type="submit" disabled={enviando} className="w-full bg-cafe-brand hover:bg-cafe-deep disabled:opacity-60 transition-colors text-white py-3.5 rounded-full font-semibold text-sm shadow-card cursor-pointer disabled:cursor-wait">
            {enviando ? 'Enviando pedido…' : `Confirmar pedido · ${formatearDinero(total)}`}
          </button>
        </div>
      </div>
    </form>
  );
}
