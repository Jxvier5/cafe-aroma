// src/views/client/CheckoutView.jsx — requiere sesión
import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useBranch } from '../../context/BranchContext';
import { pedidosService } from '../../services/pedidos';
import { BRAND } from '../../config/brandConfig';
import { formatearDinero } from '../../utils/formatters';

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
      <div className="max-w-md mx-auto py-10 text-center space-y-3">
        <div className="mx-auto w-20 h-20 rounded-full bg-emerald-100 text-cafe-sage text-4xl flex items-center justify-center">✓</div>
        <h1 className="font-display text-3xl text-cafe-ink">¡Pedido recibido!</h1>
        <div className="bg-cafe-foam rounded-3xl shadow-card px-5 py-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Número de pedido</p>
          <p className="font-mono text-xl font-bold text-cafe-dark mt-1">{pedido.NumPedido}</p>
        </div>
        <p className="text-sm text-stone-600">Total: <b>{formatearDinero(pedido.PrecioTotal)}</b> · Retiro en {sucursal.nombre}</p>
        <p className="text-xs text-stone-500">{BRAND.checkout.pickupNote}</p>
        <Link to="/mis-pedidos" className="inline-block mt-3 bg-cafe-brand text-white px-7 py-3.5 rounded-full font-bold text-sm">Seguir mi pedido</Link>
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

  return (
    <form onSubmit={confirmar} className="max-w-xl mx-auto py-2 space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-cafe-brand">Paso final</p>
        <h1 className="font-display text-3xl text-cafe-ink">Finalizar pedido</h1>
      </div>

      <div className="bg-cafe-foam p-5 rounded-[1.35rem] shadow-card space-y-4">
        <div>
          <label htmlFor="nombre" className="block text-xs font-bold text-cafe-dark mb-1.5">Nombre para el pedido</label>
          <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} placeholder={BRAND.checkout.namePlaceholder}
            className="w-full px-4 py-3.5 border border-cafe-sand rounded-2xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-cafe-brand/30" />
        </div>
        <button type="button" onClick={abrirSelector} className="w-full text-left p-4 rounded-2xl bg-cafe-crema border border-cafe-sand cursor-pointer">
          <span className="block text-[10px] font-bold text-cafe-brand uppercase tracking-wider">Retiro en</span>
          <span className="text-sm font-bold text-cafe-ink">{sucursal.nombre}</span>
          <span className="block text-[11px] text-stone-500 mt-0.5">{sucursal.direccion}</span>
          <span className="block text-[11px] font-semibold text-cafe-dark mt-1">Cambiar sucursal</span>
        </button>
        <div>
          <label htmlFor="notasPedido" className="block text-xs font-bold text-cafe-dark mb-1.5">Notas generales (opcional)</label>
          <textarea id="notasPedido" rows={2} maxLength={300} value={notas} onChange={(e) => setNotas(e.target.value)}
            className="w-full px-4 py-3.5 border border-cafe-sand rounded-2xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-cafe-brand/30 resize-none" />
        </div>
        <p className="text-xs text-stone-500 bg-cafe-crema rounded-2xl px-3 py-2.5">{BRAND.checkout.paymentNote}</p>
      </div>

      <div className="bg-cafe-ink text-white rounded-[1.35rem] shadow-float p-5 text-sm space-y-2">
        {lineas.map((l) => (
          <div key={l.lineId} className="flex justify-between text-white/85 gap-3">
            <span className="truncate">{l.cantidad}× {l.nombre}{l.notas ? ` (${l.notas})` : ''}</span>
            <span className="shrink-0">{formatearDinero(l.precio * l.cantidad)}</span>
          </div>
        ))}
        <div className="flex justify-between text-white/60 border-t border-white/15 pt-2 mt-2"><span>Subtotal</span><span>{formatearDinero(subtotal)}</span></div>
        <div className="flex justify-between text-white/60"><span>{BRAND.taxLabel}</span><span>{formatearDinero(impuesto)}</span></div>
        <div className="flex justify-between font-extrabold text-lg text-cafe-accent pt-1"><span>Total</span><span>{formatearDinero(total)}</span></div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-100 text-red-700 text-xs rounded-2xl font-medium">
          ⚠️ {error} <Link to="/carrito" className="underline font-bold ml-1">Revisar carrito</Link>
        </div>
      )}

      <button type="submit" disabled={enviando} className="w-full bg-cafe-brand hover:bg-cafe-dark disabled:opacity-60 text-white py-4 rounded-full font-extrabold text-sm shadow-float cursor-pointer disabled:cursor-wait">
        {enviando ? 'Enviando pedido…' : `Confirmar pedido · ${formatearDinero(total)}`}
      </button>
    </form>
  );
}
