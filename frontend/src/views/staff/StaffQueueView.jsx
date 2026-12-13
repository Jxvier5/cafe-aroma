// src/views/staff/StaffQueueView.jsx — cola operativa en tiempo real
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { SIGUIENTES, ICONO_ESTADO } from '../../utils/estados';
import { formatearFecha } from '../../utils/formatters';

const TABS = ['Pendiente', 'Preparando', 'Listo'];

export default function StaffQueueView() {
  const { pedidos, cargando, error, avanzandoId, cambiarEstado } = useOutletContext();
  const [tab, setTab] = useState('Pendiente');

  const porEstado = useMemo(
    () => Object.fromEntries(TABS.map((t) => [t, pedidos.filter((p) => p.Estado === t)])), [pedidos]);

  const cancelar = (p) => window.confirm(`¿Cancelar el pedido ${p.NumPedido}? Se devolverá el stock.`) && cambiarEstado(p.id, 'Cancelado');

  return (
    <div className="space-y-4">
      <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-gray-200">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${tab === t ? 'bg-cafe-dark text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
            {ICONO_ESTADO[t]} {t} <span className="opacity-70">({porEstado[t].length})</span>
          </button>
        ))}
      </div>

      {error && <p className="p-3 bg-red-50 text-red-600 text-xs rounded-xl">⚠️ {error}</p>}
      {cargando && <p className="text-center text-sm text-gray-400 py-10">Cargando cola…</p>}
      {!cargando && porEstado[tab].length === 0 && <p className="text-center text-sm text-gray-400 py-12">Sin pedidos en "{tab}" 🎉</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {porEstado[tab].map((p) => {
          const siguiente = SIGUIENTES[p.Estado][0];
          const ocupado = avanzandoId === p.id;
          return (
            <article key={p.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col gap-3 animate-fadeIn">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono font-bold text-gray-800">{p.NumPedido}</p>
                  <p className="text-xs text-gray-400">{p.Cliente_Nombre} · {formatearFecha(p.Fecha)}</p>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm">
                {p.detalles.map((d) => (
                  <li key={d.id}>
                    <span className="font-bold">{d.Cantidad}×</span> {d.Producto_Nombre}
                    {d.Notas && <span className="block text-xs font-semibold text-amber-700 bg-amber-50 rounded px-2 py-0.5 mt-0.5">📝 {d.Notas}</span>}
                  </li>
                ))}
              </ul>
              {p.Notas && <p className="text-[11px] text-gray-500 border-t border-gray-100 pt-2">{p.Notas}</p>}
              <div className="flex gap-2 mt-auto pt-1">
                {siguiente && (
                  <button disabled={ocupado} onClick={() => cambiarEstado(p.id, siguiente)}
                    className="flex-1 bg-cafe-dark hover:bg-[#38291e] disabled:opacity-50 text-white font-bold text-xs py-3 rounded-xl cursor-pointer">
                    {ocupado ? 'Guardando…' : `${ICONO_ESTADO[siguiente]} Pasar a ${siguiente}`}
                  </button>
                )}
                <button disabled={ocupado} onClick={() => cancelar(p)} className="px-3 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl cursor-pointer">Cancelar</button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}