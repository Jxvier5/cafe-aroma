// src/views/client/MisPedidosView.jsx
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { pedidosService } from '../../services/pedidos';
import { BRAND } from '../../config/brandConfig';
import { formatearDinero, formatearFecha } from '../../utils/formatters';
import { ICONO_ESTADO, esActivo, varianteEstado } from '../../utils/estados';
import Badge from '../../components/ui/Badge';

const PASOS = ['Pendiente', 'Preparando', 'Listo', 'Entregado'];

export default function MisPedidosView() {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    try { setPedidos(await pedidosService.getMisPedidos()); setError(''); }
    catch (e) { setError(e.message); }
    finally { setCargando(false); }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const hayActivos = pedidos.some((p) => esActivo(p.Estado));
  useEffect(() => {
    if (!hayActivos) return;
    const id = setInterval(() => { if (!document.hidden) cargar(); }, BRAND.pollClientMs);
    return () => clearInterval(id);
  }, [hayActivos, cargar]);

  if (cargando) return <p className="text-center py-20 text-stone-500 text-sm animate-pulse">Cargando tus pedidos…</p>;

  return (
    <div className="max-w-2xl mx-auto py-4 space-y-4">
      <h1 className="text-2xl font-extrabold text-stone-900">Mis pedidos</h1>
      {error && <p className="p-3 bg-red-50 text-red-700 text-xs rounded-xl">⚠️ {error}</p>}
      {pedidos.length === 0 && !error && (
        <div className="text-center py-12">
          <div className="text-5xl">🧾</div>
          <p className="text-sm text-stone-500 mt-3">Aún no has hecho pedidos.</p>
          <Link to="/menu" className="inline-block mt-4 bg-amber-950 text-white px-6 py-3 rounded-full font-bold text-xs uppercase">Ir al menú</Link>
        </div>
      )}
      {pedidos.map((p) => {
        const idx = PASOS.indexOf(p.Estado);
        return (
          <article key={p.id} className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono font-bold text-sm text-stone-900">{p.NumPedido}</p>
                <p className="text-[11px] text-stone-400">{formatearFecha(p.Fecha)}</p>
              </div>
              <Badge variant={varianteEstado(p.Estado)}>{ICONO_ESTADO[p.Estado]} {p.Estado}</Badge>
            </div>
            {p.Estado !== 'Cancelado' && (
              <div className="flex gap-1.5" aria-label={`Estado: ${p.Estado}`}>
                {PASOS.map((s, i) => <div key={s} className={`h-1.5 flex-1 rounded-full ${i <= idx ? 'bg-amber-900' : 'bg-stone-200'}`} />)}
              </div>
            )}
            <ul className="text-xs text-stone-600 space-y-1">
              {p.detalles.map((d) => (
                <li key={d.id}>{d.Cantidad}× {d.Producto_Nombre}{d.Notas && <span className="text-stone-400"> — {d.Notas}</span>}</li>
              ))}
            </ul>
            <p className="text-right font-black text-amber-950 text-sm">{formatearDinero(p.PrecioTotal)}</p>
          </article>
        );
      })}
    </div>
  );
}