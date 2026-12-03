// src/views/RegistrosView.jsx
import React from 'react';
import Badge from '../../components/ui/Badge';
import RecordDetailModal from '../../components/records/RecordDetailModal';
import { useRecordFilters } from '../../hooks/useRecordFilters';
import { formatearDinero, formatearFecha, parsePedido } from '../../utils/formatters';

export default function RegistrosView({ pedidos = [] }) {
  const { state, actions } = useRecordFilters(pedidos, 10);
  const tieneFiltrosActivos = state.busqueda || state.filtroEstado !== 'TODOS' || state.fecha;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between min-h-[400px]">
        
        {/* CABECERA Y FILTROS */}
        <div className="p-5 border-b border-gray-100 bg-gray-50/50 space-y-4 text-left">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Historial de Transacciones Pasadas</h3>
              <p className="text-xs text-gray-500">Consulta y gestiona el registro de tus pedidos finalizados</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-2.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-base">💵</div>
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Ingresos Totales (Entregados)</span>
                <span className="text-lg font-bold text-emerald-700">{formatearDinero(state.totalGanado)}</span>
              </div>
            </div>
          </div>

          {/* FILTROS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <input 
              type="text" 
              placeholder="Buscar ID, N° o Cliente..." 
              value={state.busqueda} 
              onChange={e => actions.setBusqueda(e.target.value)} 
              className="h-10 px-3 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#4a3728]" 
            />
            <select 
              value={state.filtroEstado} 
              onChange={e => actions.setFiltroEstado(e.target.value)} 
              className="h-10 px-3 bg-white border border-gray-300 rounded-lg text-sm"
            >
              <option value="TODOS">📋 Todos los Históricos</option>
              <option value="Entregado">✅ Entregados</option>
              <option value="Cancelado">❌ Cancelados</option>
            </select>
            <input 
              type="date" 
              value={state.fecha} 
              onChange={e => actions.setFecha(e.target.value)} 
              className="h-10 px-3 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-[#4a3728]" 
            />
          </div>

          {tieneFiltrosActivos && (
            <div className="flex justify-end pt-1">
              <button 
                onClick={actions.limpiarFiltros} 
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
              >
                🧹 Limpiar Filtros
              </button>
            </div>
          )}
        </div>

        {/* TABLA */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-xs font-semibold text-gray-400 uppercase bg-gray-50/70">
                <th className="py-3.5 px-6">ID Pedido</th>
                <th className="py-3.5 px-6">Cliente</th>
                <th className="py-3.5 px-6">Fecha / Hora</th>
                <th className="py-3.5 px-6 text-center">Cant. Items</th>
                <th className="py-3.5 px-6">Total</th>
                <th className="py-3.5 px-6">Estado</th>
                <th className="py-3.5 px-6 text-center">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {state.currentItems.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-gray-400 font-medium">
                    No se encontraron registros históricos.
                  </td>
                </tr>
              ) : (
                state.currentItems.map((pedidoRaw) => {
                  const p = parsePedido(pedidoRaw);
                  const cantUds = (p.detalles || []).reduce((acc, item) => acc + (item.Cantidad || 0), 0);
                  return (
                    <tr key={p.id} className="hover:bg-gray-50/50">
                      <td className="py-4 px-6 font-mono text-gray-600">{p.codigo}</td>
                      <td className="py-4 px-6 font-medium text-gray-800">{p.cliente}</td>
                      <td className="py-4 px-6 text-gray-400">{formatearFecha(p.fecha)}</td>
                      <td className="py-4 px-6 text-center text-gray-600">{cantUds} uds</td>
                      <td className="py-4 px-6 font-semibold text-gray-700">{formatearDinero(p.total)}</td>
                      <td className="py-4 px-6">
                        <Badge variant={p.estado.toLowerCase() === 'entregado' ? 'success' : 'danger'}>{p.estado}</Badge>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button 
                          onClick={() => actions.setPedidoSeleccionado(p)} 
                          className="px-3.5 py-1.5 bg-[#4a3728] hover:bg-[#38291e] text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                        >
                          👁️ Ver Detalles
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
        <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30 text-xs font-medium text-gray-500">
          <div>
            Mostrando {state.totalItems === 0 ? 0 : state.indexOfFirstItem + 1} a {Math.min(state.indexOfFirstItem + 10, state.totalItems)} de {state.totalItems} registros
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={() => actions.setCurrentPage(1)} disabled={state.currentPage === 1} className="p-2 border border-gray-200 rounded-md bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed select-none">«</button>
            <button onClick={() => actions.setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={state.currentPage === 1} className="p-2 border border-gray-200 rounded-md bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed select-none">‹</button>
            <span className="px-3 py-1.5 bg-gray-100 rounded-md font-semibold text-gray-600 select-none">Pág. {state.currentPage} de {state.totalPages}</span>
            <button onClick={() => actions.setCurrentPage(prev => Math.min(prev + 1, state.totalPages))} disabled={state.currentPage === state.totalPages} className="p-2 border border-gray-200 rounded-md bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed select-none">›</button>
            <button onClick={() => actions.setCurrentPage(state.totalPages)} disabled={state.currentPage === state.totalPages} className="p-2 border border-gray-200 rounded-md bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed select-none">»</button>
          </div>
        </div>
      </div>

      <RecordDetailModal 
        pedido={state.pedidoSeleccionado} 
        onClose={() => actions.setPedidoSeleccionado(null)} 
        formatearDinero={formatearDinero} 
      />
    </div>
  );
}