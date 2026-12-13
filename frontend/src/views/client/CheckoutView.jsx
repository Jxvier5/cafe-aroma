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
      <div className="max-w-md mx-auto py-12 text-center space-y-3">
        <div className="text-6xl">✅</div>
        <h1 className="text-2xl font-extrabold text-stone-900">¡Pedido recibido!</h1>
        <p className="font-mono text-lg font-bold text-amber-900">{pedido.NumPedido}</p>
        <p className="text-sm text-stone-600">Total: <b>{formatearDinero(pedido.PrecioTotal)}</b> · Retiro en {sucursal.nombre}</p>
        <p className="text-xs text-stone-500">{BRAND.checkout.pickupNote}</p>
        <Link to="/mis-pedidos" className="inline-block mt-4 bg-amber-950 text-white px-7 py-3 rounded-full font-bold text-xs uppercase tracking-wider">Seguir mi pedido</Link>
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
    <form onSubmit={confirmar} className="max-w-xl mx-auto py-4 space-y-5">
      <h1 className="text-2xl font-extrabold text-stone-900">Finalizar pedido</h1>

      <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
        <div>
          <label htmlFor="nombre" className="block text-xs font-bold text-stone-700 mb-1">Nombre para el pedido</label>
          <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} placeholder={BRAND.checkout.namePlaceholder}
            className="w-full px-4 py-3 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-800" />
        </div>
        <button type="button" onClick={abrirSelector} className="w-full text-left p-3 rounded-xl bg-stone-50 border border-stone-200 cursor-pointer">
          <span className="block text-[10px] font-bold text-stone-400 uppercase">Retiro en</span>
          <span className="text-sm font-bold text-stone-900">📍 {sucursal.nombre}</span>
          <span className="block text-[11px] text-stone-500">{sucursal.direccion}</span>
        </button>
        <div>
          <label htmlFor="notasPedido" className="block text-xs font-bold text-stone-700 mb-1">Notas generales (opcional)</label>
          <textarea id="notasPedido" rows={2} maxLength={300} value={notas} onChange={(e) => setNotas(e.target.value)}
            className="w-full px-4 py-3 border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-800 resize-none" />
        </div>
        <p className="text-xs text-stone-500">💳 {BRAND.checkout.paymentNote}</p>
      </div>

      <div className="bg-stone-50 rounded-2xl border border-stone-200 p-5 text-sm space-y-1.5">
        {lineas.map((l) => (
          <div key={l.lineId} className="flex justify-between text-stone-700">
            <span className="truncate pr-2">{l.cantidad}× {l.nombre}{l.notas ? ` (${l.notas})` : ''}</span>
            <span>{formatearDinero(l.precio * l.cantidad)}</span>
          </div>
        ))}
        <div className="flex justify-between text-stone-500 border-t border-stone-200 pt-2 mt-2"><span>Subtotal</span><span>{formatearDinero(subtotal)}</span></div>
        <div className="flex justify-between text-stone-500"><span>{BRAND.taxLabel}</span><span>{formatearDinero(impuesto)}</span></div>
        <div className="flex justify-between font-black text-base text-stone-900 pt-1"><span>Total</span><span>{formatearDinero(total)}</span></div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-100 text-red-700 text-xs rounded-xl font-medium">
          ⚠️ {error} <Link to="/carrito" className="underline font-bold ml-1">Revisar carrito</Link>
        </div>
      )}

      <button type="submit" disabled={enviando} className="w-full bg-amber-950 hover:bg-amber-800 disabled:opacity-60 text-white py-4 rounded-full font-extrabold text-sm uppercase tracking-wider shadow-lg cursor-pointer disabled:cursor-wait">
        {enviando ? 'Enviando pedido…' : 'Confirmar pedido'}
      </button>
    </form>
  );
}