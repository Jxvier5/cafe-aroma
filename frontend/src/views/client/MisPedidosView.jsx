// src/views/client/MisPedidosView.jsx
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { pedidosService } from '../../services/pedidos';
import { BRAND } from '../../config/brandConfig';
import { formatearDinero, formatearFecha } from '../../utils/formatters';
import { esActivo, varianteEstado } from '../../utils/estados';
import Badge from '../../components/ui/Badge';
import Icon from '../../components/ui/Icon';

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
      <div className="max-w-2xl mx-auto py-6 space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-40 rounded-xl bg-white border border-cafe-sand animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-2 space-y-5">
      <div>
        <p className="text-sm font-medium text-cafe-brand">Historial</p>
        <h1 className="text-3xl font-semibold tracking-tight text-cafe-ink">Mis pedidos</h1>
      </div>
      {error && <p className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">{error}</p>}
      {pedidos.length === 0 && !error && (
        <div className="text-center py-14 bg-white rounded-xl border border-cafe-sand shadow-card">
          <div className="mx-auto w-14 h-14 rounded-full bg-cafe-mist text-stone-500 flex items-center justify-center"><Icon name="receipt" className="w-6 h-6" /></div>
          <p className="text-xl font-semibold text-cafe-ink mt-4">Aún no has hecho pedidos.</p>
          <p className="text-sm text-stone-500 mt-1">Tu próximo café está a un toque.</p>
          <Link to="/menu" className="inline-block mt-5 bg-cafe-brand hover:bg-cafe-deep transition-colors text-white px-6 py-3 rounded-full font-semibold text-sm">Ir al menú</Link>
        </div>
      )}
      {pedidos.map((p) => {
        const idx = PASOS.indexOf(p.Estado);
        const activo = esActivo(p.Estado);
        return (
          <article key={p.id} className={`bg-white rounded-xl border shadow-card p-4 md:p-5 space-y-4 ${activo ? 'border-cafe-brand/50' : 'border-cafe-sand'}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono font-semibold text-cafe-ink">{p.NumPedido}</p>
                <p className="text-xs text-stone-500 mt-0.5">{formatearFecha(p.Fecha)}</p>
              </div>
              <Badge variant={varianteEstado(p.Estado)}>{p.Estado}</Badge>
            </div>
            {p.Estado !== 'Cancelado' && (
              <ol className="grid grid-cols-4" aria-label={`Estado: ${p.Estado}`}>
                {PASOS.map((s, i) => {
                  const hecho = i < idx || (i === idx && p.Estado === 'Entregado');
                  const actual = i === idx && !hecho;
                  return (
                    <li key={s} className="relative flex flex-col items-center gap-1.5">
                      {i > 0 && <span className={`absolute top-[13px] right-1/2 w-full h-0.5 ${i <= idx ? 'bg-cafe-brand' : 'bg-cafe-sand'}`} />}
                      <span className={`relative z-10 w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center ${hecho ? 'bg-cafe-brand text-white' : actual ? 'bg-cafe-brand text-white ring-4 ring-orange-100' : 'bg-cafe-mist text-stone-400'}`}>
                        {hecho ? <Icon name="check" className="w-3.5 h-3.5" strokeWidth={2.2} /> : i + 1}
                      </span>
                      <span className={`text-xs font-medium text-center ${hecho || actual ? 'text-cafe-ink' : 'text-stone-400'}`}>{s}</span>
                    </li>
                  );
                })}
              </ol>
            )}
            <ul className="text-sm text-stone-600 space-y-1.5 border-t border-cafe-sand pt-3.5">
              {p.detalles.map((d) => (
                <li key={d.id} className="flex justify-between gap-3">
                  <span>{d.Cantidad}× {d.Producto_Nombre}{d.Notas && <span className="text-cafe-deep"> — {d.Notas}</span>}</span>
                </li>
              ))}
            </ul>
            <p className="text-right font-semibold text-cafe-ink text-lg tabular-nums">{formatearDinero(p.PrecioTotal)}</p>
          </article>
        );
      })}
    </div>
  );
}
