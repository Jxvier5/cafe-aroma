// src/components/orders/OrderTable.jsx
import React from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Select from '../ui/Select';
import OrderDetailsModal from './OrderDetailsModal';
import { useOrderTable } from '../../hooks/useOrderTable';

export default function OrderTable({ pedidos, onPedidoActualizado }) {
  const { state, actions } = useOrderTable(pedidos, onPedidoActualizado);

  const obtenerVarianteEstado = (estado) => {
    switch (estado?.toLowerCase()) {
      case 'listo':
      case 'entregado': return 'success';
      case 'preparando': return 'warning';
      case 'cancelado': return 'danger';
      default: return 'default';
    }
  };

  const formatearFecha = (fechaISO) => {
    if (!fechaISO) return 'Sin fecha';
    return new Date(fechaISO).toLocaleDateString('es-ES', {
      day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      {/* HEADER / FILTROS */}
      <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gray-50/50">
        <h3 className="font-semibold text-gray-700">Últimas Transacciones</h3>

        <div className="flex items-center gap-2 h-10">
          <div className="relative shadow-sm w-64 h-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Buscar por ID, N° o Cliente..."
              value={state.busqueda}
              onChange={(e) => actions.setBusqueda(e.target.value)}
              className="w-full h-full pl-9 pr-3 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#4a3728]"
            />
          </div>

          <select
            value={state.estadoSeleccionado}
            onChange={(e) => actions.setEstadoSeleccionado(e.target.value)}
            className="h-full px-3 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors focus:outline-none focus:border-[#4a3728] cursor-pointer"
          >
            <option value="Activos">🔥 Pedidos Activos (Cola)</option>
            <option value="Todos">📋 Todos los Pedidos</option>
            <option disabled className="text-gray-300">────────────────</option>
            <option value="Pendiente">⏳ Pendientes</option>
            <option value="Preparando">👨‍🍳 En Cocina</option>
            <option value="Listo">☕ Listos</option>
            <option value="Entregado">✅ Entregados</option>
            <option value="Cancelado">❌ Cancelados</option>
          </select>
        </div>
      </div>

      {/* TABLA DE DATOS */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-xs font-semibold text-gray-400 uppercase bg-gray-50/70 tracking-wider">
              <th className="py-3.5 px-6">ID Pedido</th>
              <th className="py-3.5 px-6">Cliente</th>
              <th className="py-3.5 px-6">Fecha/Hora</th>
              <th className="py-3.5 px-6">Total</th>
              <th className="py-3.5 px-6">Estado</th>
              <th className="py-3.5 px-6 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {state.pedidosPaginados.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-gray-400 font-medium bg-gray-50/10">
                  No hay pedidos en este momento. 🎉
                </td>
              </tr>
            ) : (
              state.pedidosPaginados.map((pedido) => (
                <tr key={pedido.id} className="hover:bg-[#FAFAFA] transition-colors duration-150">
                  <td className="py-4 px-6 font-mono font-medium text-gray-600">{pedido.NumPedido || `N° 00${pedido.id}`}</td>
                  <td className="py-4 px-6 font-medium text-gray-800">{pedido.Cliente_Nombre || `Cliente #${pedido.Cliente_ID}`}</td>
                  <td className="py-4 px-6 text-gray-400">{formatearFecha(pedido.Fecha)}</td>
                  <td className="py-4 px-6 font-semibold text-gray-700">${parseFloat(pedido.PrecioTotal || 0).toFixed(2)}</td>
                  <td className="py-4 px-6">
                    <Badge variant={obtenerVarianteEstado(pedido.Estado)}>{pedido.Estado || 'Pendiente'}</Badge>
                  </td>
                  <td className="py-4 px-6 text-center relative">
                    <button
                      onClick={() => actions.setMenuAbierto(state.menuAbierto === pedido.id ? null : pedido.id)}
                      className="text-gray-400 hover:text-gray-700 p-1 rounded-md hover:bg-gray-100 font-bold transition-colors cursor-pointer"
                    >
                      ⋮
                    </button>

                    {state.menuAbierto === pedido.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => actions.setMenuAbierto(null)}></div>
                        <div className="absolute right-12 top-2 w-36 bg-white rounded-lg border border-gray-200 shadow-lg py-1 z-20 text-left">
                          <button
                            className="w-full px-3 py-1.5 text-xs text-gray-700 hover:bg-amber-50 hover:text-amber-900 flex items-center gap-1 transition-colors cursor-pointer font-medium"
                            onClick={() => actions.abrirModal('detalles', pedido)}
                          >
                            👁️ Ver Detalles
                          </button>
                          <button
                            className="w-full px-3 py-1.5 text-xs text-gray-700 hover:bg-amber-50 hover:text-amber-900 flex items-center gap-1 transition-colors cursor-pointer font-medium"
                            onClick={() => actions.abrirModal('estado', pedido)}
                          >
                            ✏️ Cambiar Estado
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER / PAGINACIÓN */}
      <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30 text-xs font-medium text-gray-500">
        <div>
          Mostrando {state.totalItems > 0 ? state.indiceInicial + 1 : 0} a {Math.min(state.indiceFinal, state.totalItems)} de {state.totalItems} pedidos
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => actions.setPaginaActual(1)} disabled={state.paginaValida === 1} className="p-2 border border-gray-200 rounded-md bg-white disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed">«</button>
          <button onClick={() => actions.setPaginaActual((p) => Math.max(p - 1, 1))} disabled={state.paginaValida === 1} className="p-2 border border-gray-200 rounded-md bg-white disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed">‹</button>
          <span className="px-3 py-1.5 bg-gray-100 rounded-md font-semibold text-gray-600">Pág. {state.paginaValida} de {state.totalPaginas}</span>
          <button onClick={() => actions.setPaginaActual((p) => Math.min(p + 1, state.totalPaginas))} disabled={state.paginaValida === state.totalPaginas} className="p-2 border border-gray-200 rounded-md bg-white disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed">›</button>
          <button onClick={() => actions.setPaginaActual(state.totalPaginas)} disabled={state.paginaValida === state.totalPaginas} className="p-2 border border-gray-200 rounded-md bg-white disabled:opacity-40 font-bold transition-colors cursor-pointer disabled:cursor-not-allowed">»</button>
        </div>
      </div>

      {/* MODAL DETALLES */}
      {state.modalTipo === 'detalles' && (
        <OrderDetailsModal pedido={state.pedidoSeleccionado} onClose={actions.cerrarModal} />
      )}

      {/* MODAL CAMBIO DE ESTADO */}
      {state.modalTipo === 'estado' && state.pedidoSeleccionado && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={actions.cerrarModal}
        >
          <div 
            className="bg-white rounded-xl shadow-xl max-w-xs w-full overflow-hidden border border-gray-100 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5">
              <h4 className="font-bold text-gray-800 text-base mb-1">Actualizar Estado</h4>
              <p className="text-xs text-gray-400 font-mono mb-4">{state.pedidoSeleccionado.NumPedido}</p>

              <Select
                label="NUEVO ESTADO DE PREPARACIÓN"
                value={state.nuevoEstado}
                onChange={(e) => actions.setNuevoEstado(e.target.value)}
              >
                <option value="Pendiente">⏳ Pendiente</option>
                <option value="Preparando">👨‍🍳 Preparando</option>
                <option value="Listo">☕ Listo</option>
                <option value="Entregado">✅ Entregado</option>
                <option value="Cancelado">❌ Cancelado</option>
              </Select>
            </div>

            <div className="bg-gray-50 px-4 py-3 border-t border-gray-100 flex justify-end space-x-2">
              <Button variant="secondary" onClick={actions.cerrarModal}>
                Regresar
              </Button>
              <Button 
                onClick={actions.handleActualizarEstado} 
                disabled={state.guardandoEstado}
              >
                {state.guardandoEstado ? 'Guardando...' : 'Aplicar Estado'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}