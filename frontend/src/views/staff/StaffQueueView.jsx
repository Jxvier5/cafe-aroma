// src/views/staff/StaffQueueView.jsx — cola operativa en tiempo real
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { SIGUIENTES } from '../../utils/estados';
import { formatearFecha } from '../../utils/formatters';
import Icon from '../../components/ui/Icon';

const TABS = ['Pendiente', 'Preparando', 'Listo'];

export default function StaffQueueView() {
  const { pedidos, cargando, error, avanzandoId, cambiarEstado } = useOutletContext();
  const [tab, setTab] = useState('Pendiente');

  const porEstado = useMemo(
    () => Object.fromEntries(TABS.map((t) => [t, pedidos.filter((p) => p.Estado === t)])), [pedidos]);

  const cancelar = (p) => window.confirm(`¿Cancelar el pedido ${p.NumPedido}? Se devolverá el stock.`) && cambiarEstado(p.id, 'Cancelado');

  return (
    <div className="space-y-4">
      <div className="flex gap-1 bg-white p-1 rounded-xl border border-cafe-sand shadow-card">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${tab === t ? 'bg-cafe-dark text-white' : 'text-stone-500 hover:bg-cafe-mist'}`}>
            {t} <span className={`ml-1 tabular-nums ${tab === t ? 'text-white/60' : 'text-stone-400'}`}>{porEstado[t].length}</span>
          </button>
        ))}
      </div>

      {error && <p className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">{error}</p>}
      {cargando && <p className="text-center text-sm text-stone-400 py-10">Cargando cola…</p>}
      {!cargando && porEstado[tab].length === 0 && <p className="text-center text-sm text-stone-400 py-14">Sin pedidos en "{tab}".</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {porEstado[tab].map((p) => {
          const siguiente = SIGUIENTES[p.Estado][0];
          const ocupado = avanzandoId === p.id;
          return (
            <article key={p.id} className="bg-white rounded-xl border border-cafe-sand shadow-card p-4 flex flex-col gap-3 animate-fadeIn">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono font-semibold text-cafe-ink">{p.NumPedido}</p>
                  <p className="text-sm text-stone-500 mt-0.5">{p.Cliente_Nombre} · {formatearFecha(p.Fecha)}</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm border-t border-cafe-sand pt-3">
                {p.detalles.map((d) => (
                  <li key={d.id} className="text-cafe-oscuro">
                    <span className="font-semibold text-cafe-ink tabular-nums">{d.Cantidad}×</span> {d.Producto_Nombre}
                    {d.Notas && <span className="flex items-start gap-1.5 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-md px-2 py-1 mt-1"><Icon name="note" className="w-3.5 h-3.5 mt-px shrink-0" /> {d.Notas}</span>}
                  </li>
                ))}
              </ul>
              {p.Notas && <p className="text-xs text-stone-500 border-t border-cafe-sand pt-2.5">{p.Notas}</p>}
              <div className="flex gap-2 mt-auto pt-1">
                {siguiente && (
                  <button disabled={ocupado} onClick={() => cambiarEstado(p.id, siguiente)}
                    className="flex-1 bg-cafe-brand hover:bg-cafe-deep disabled:opacity-50 text-white font-semibold text-sm py-3 rounded-lg transition-colors cursor-pointer">
                    {ocupado ? 'Guardando…' : `Pasar a ${siguiente}`}
                  </button>
                )}
                <button disabled={ocupado} onClick={() => cancelar(p)} className="px-4 text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50 rounded-lg transition-colors cursor-pointer disabled:opacity-50">Cancelar</button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
