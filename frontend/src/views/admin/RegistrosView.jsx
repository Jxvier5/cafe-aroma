// src/views/RegistrosView.jsx
import React from 'react';
import Badge from '../../components/ui/Badge';
import Icon from '../../components/ui/Icon';
import Pagination from '../../components/ui/Pagination';
import RecordDetailModal from '../../components/records/RecordDetailModal';
import { useRecordFilters } from '../../hooks/useRecordFilters';
import { formatearDinero, formatearFecha, parsePedido } from '../../utils/formatters';

export default function RegistrosView({ pedidos = [] }) {
  const { state, actions } = useRecordFilters(pedidos, 10);
  const tieneFiltrosActivos = state.busqueda || state.filtroEstado !== 'TODOS' || state.fecha;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-cafe-sand shadow-card overflow-hidden flex flex-col justify-between min-h-[400px]">
        
        {/* CABECERA Y FILTROS */}
        <div className="px-4 sm:px-6 py-5 border-b border-cafe-sand space-y-4 text-left">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-semibold text-cafe-ink text-lg">Historial de transacciones</h3>
              <p className="text-sm text-stone-500 mt-0.5">Consulta el registro de tus pedidos finalizados</p>
            </div>
            <div className="border border-cafe-sand rounded-lg px-4 py-2.5 flex items-center gap-3 bg-cafe-crema">
              <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center"><Icon name="wallet" className="w-5 h-5" /></span>
              <div>
                <span className="text-xs text-stone-500 block">Ingresos totales (entregados)</span>
                <span className="text-lg font-semibold text-cafe-ink tabular-nums">{formatearDinero(state.totalGanado)}</span>
              </div>
            </div>
          </div>

          {/* FILTROS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="relative h-10">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-stone-400"><Icon name="search" className="w-4 h-4" /></span>
              <input 
                type="text" 
                placeholder="Buscar ID, N° o cliente" 
                value={state.busqueda} 
                onChange={e => actions.setBusqueda(e.target.value)} 
                className="w-full h-full pl-9 pr-3 text-sm bg-white border border-cafe-sand rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15" 
              />
            </div>
            <select 
              value={state.filtroEstado} 
              onChange={e => actions.setFiltroEstado(e.target.value)} 
              className="h-10 px-3 bg-white border border-cafe-sand rounded-lg text-sm text-cafe-oscuro focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 cursor-pointer"
            >
              <option value="TODOS">Todos los históricos</option>
              <option value="Entregado">Entregados</option>
              <option value="Cancelado">Cancelados</option>
            </select>
            <input 
              type="date" 
              value={state.fecha} 
              onChange={e => actions.setFecha(e.target.value)} 
              className="h-10 px-3 border border-cafe-sand rounded-lg text-sm text-cafe-oscuro bg-white focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15" 
            />
          </div>

          {tieneFiltrosActivos && (
            <div className="flex justify-end">
              <button 
                onClick={actions.limpiarFiltros} 
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-stone-600 hover:text-cafe-ink hover:bg-cafe-mist rounded-lg text-sm font-medium cursor-pointer transition-colors"
              >
                <Icon name="close" className="w-3.5 h-3.5" /> Limpiar filtros
              </button>
            </div>
          )}
        </div>

        {/* TABLA */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-cafe-sand text-sm text-stone-500 bg-cafe-crema">
                <th className="py-3 px-6 font-medium">ID pedido</th>
                <th className="py-3 px-6 font-medium">Cliente</th>
                <th className="py-3 px-6 font-medium">Fecha y hora</th>
                <th className="py-3 px-6 font-medium text-center">Cant. items</th>
                <th className="py-3 px-6 font-medium">Total</th>
                <th className="py-3 px-6 font-medium">Estado</th>
                <th className="py-3 px-6 font-medium text-center">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cafe-sand/70 text-sm">
              {state.currentItems.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-stone-400">
                    No se encontraron registros históricos.
                  </td>
                </tr>
              ) : (
                state.currentItems.map((pedidoRaw) => {
                  const p = parsePedido(pedidoRaw);
                  const cantUds = (p.detalles || []).reduce((acc, item) => acc + (item.Cantidad || 0), 0);
                  return (
                    <tr key={p.id} className="hover:bg-cafe-crema transition-colors">
                      <td className="py-3.5 px-6 font-mono text-[13px] font-medium text-cafe-oscuro">{p.codigo}</td>
                      <td className="py-3.5 px-6 font-medium text-cafe-ink">{p.cliente}</td>
                      <td className="py-3.5 px-6 text-stone-500">{formatearFecha(p.fecha)}</td>
                      <td className="py-3.5 px-6 text-center text-stone-600 tabular-nums">{cantUds} uds</td>
                      <td className="py-3.5 px-6 font-semibold text-cafe-ink tabular-nums">{formatearDinero(p.total)}</td>
                      <td className="py-3.5 px-6">
                        <Badge variant={p.estado.toLowerCase() === 'entregado' ? 'success' : 'danger'}>{p.estado}</Badge>
                      </td>
                      <td className="py-3.5 px-6 text-center">
                        <button 
                          onClick={() => actions.setPedidoSeleccionado(p)} 
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-cafe-sand hover:border-cafe-brand/40 hover:text-cafe-brand text-cafe-oscuro rounded-lg text-sm font-medium cursor-pointer transition-colors"
                        >
                          <Icon name="eye" className="w-3.5 h-3.5" /> Ver detalles
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINACIÓN */}
        <Pagination page={state.currentPage} totalPages={state.totalPages} onChange={actions.setCurrentPage}>
          Mostrando {state.totalItems === 0 ? 0 : state.indexOfFirstItem + 1} a {Math.min(state.indexOfFirstItem + 10, state.totalItems)} de {state.totalItems} registros
        </Pagination>
      </div>

      <RecordDetailModal 
        pedido={state.pedidoSeleccionado} 
        onClose={() => actions.setPedidoSeleccionado(null)} 
        formatearDinero={formatearDinero} 
      />
    </div>
  );
}
