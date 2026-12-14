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

  if (cargando) {
    return (
      <div className="max-w-xl mx-auto py-6 space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-36 rounded-[1.35rem] bg-cafe-foam shadow-card animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-2 space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-cafe-brand">Historial</p>
        <h1 className="font-display text-3xl text-cafe-ink">Mis pedidos</h1>
      </div>
      {error && <p className="p-3 bg-red-50 text-red-700 text-xs rounded-2xl">⚠️ {error}</p>}
      {pedidos.length === 0 && !error && (
        <div className="text-center py-14 bg-cafe-foam rounded-[1.6rem] shadow-card">
          <p className="font-display text-2xl text-cafe-ink">Aún no has hecho pedidos.</p>
          <p className="text-sm text-stone-500 mt-1">Tu próximo café está a un toque.</p>
          <Link to="/menu" className="inline-block mt-5 bg-cafe-brand text-white px-6 py-3 rounded-full font-bold text-sm">Ir al menú</Link>
        </div>
      )}
      {pedidos.map((p) => {
        const idx = PASOS.indexOf(p.Estado);
        const activo = esActivo(p.Estado);
        return (
          <article key={p.id} className={`bg-cafe-foam rounded-[1.35rem] shadow-card p-4 space-y-3 ${activo ? 'ring-2 ring-cafe-accent/70' : ''}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono font-bold text-sm text-cafe-ink">{p.NumPedido}</p>
                <p className="text-[11px] text-stone-400">{formatearFecha(p.Fecha)}</p>
              </div>
              <Badge variant={varianteEstado(p.Estado)}>{ICONO_ESTADO[p.Estado]} {p.Estado}</Badge>
            </div>
            {p.Estado !== 'Cancelado' && (
              <div className="grid grid-cols-4 gap-1.5" aria-label={`Estado: ${p.Estado}`}>
                {PASOS.map((s, i) => (
                  <div key={s}>
                    <div className={`h-1.5 rounded-full ${i <= idx ? 'bg-cafe-brand' : 'bg-cafe-sand'}`} />
                    <p className={`text-[9px] font-bold text-center mt-1 ${i <= idx ? 'text-cafe-dark' : 'text-stone-400'}`}>{s}</p>
                  </div>
                ))}
              </div>
            )}
            <ul className="text-xs text-stone-600 space-y-1.5">
              {p.detalles.map((d) => (
                <li key={d.id} className="flex justify-between gap-3">
                  <span>{d.Cantidad}× {d.Producto_Nombre}{d.Notas && <span className="text-cafe-brand"> — {d.Notas}</span>}</span>
                </li>
              ))}
            </ul>
            <p className="text-right font-extrabold text-cafe-dark text-base">{formatearDinero(p.PrecioTotal)}</p>
          </article>
        );
      })}
    </div>
  );
}
