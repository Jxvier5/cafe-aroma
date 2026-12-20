// src/components/orders/OrderTable.jsx
import React from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Select from '../ui/Select';
import Icon from '../ui/Icon';
import Pagination from '../ui/Pagination';
import OrderDetailsModal from './OrderDetailsModal';
import { useOrderTable } from '../../hooks/useOrderTable';
import { SIGUIENTES, varianteEstado } from '../../utils/estados';

export default function OrderTable({ pedidos, onPedidoActualizado }) {
  const { state, actions } = useOrderTable(pedidos, onPedidoActualizado);

  const formatearFecha = (fechaISO) => {
    if (!fechaISO) return 'Sin fecha';
    return new Date(fechaISO).toLocaleDateString('es-ES', {
      day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-xl border border-cafe-sand shadow-card overflow-hidden flex flex-col">
      {/* HEADER / FILTROS */}
      <div className="px-4 sm:px-6 py-4 border-b border-cafe-sand flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h3 className="font-semibold text-cafe-ink">Últimas transacciones</h3>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="relative w-full sm:w-72 h-10">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-stone-400"><Icon name="search" className="w-4 h-4" /></span>
            <input
              type="text"
              placeholder="Buscar por ID, N° o cliente"
              value={state.busqueda}
              onChange={(e) => actions.setBusqueda(e.target.value)}
              className="w-full h-full pl-9 pr-3 text-sm bg-white border border-cafe-sand rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15"
            />
          </div>

          <select
            value={state.estadoSeleccionado}
            onChange={(e) => actions.setEstadoSeleccionado(e.target.value)}
            className="h-10 px-3 bg-white text-cafe-oscuro border border-cafe-sand rounded-lg text-sm focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 cursor-pointer"
          >
            <option value="Activos">Pedidos activos (cola)</option>
            <option value="Todos">Todos los pedidos</option>
            <option disabled className="text-gray-300">────────────────</option>
            <option value="Pendiente">Pendientes</option>
            <option value="Preparando">En cocina</option>
            <option value="Listo">Listos</option>
            <option value="Entregado">Entregados</option>
            <option value="Cancelado">Cancelados</option>
          </select>
        </div>
      </div>

      {/* TABLA DE DATOS */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-cafe-sand text-sm font-medium text-stone-500 bg-cafe-crema">
              <th className="py-3 px-6 font-medium">ID pedido</th>
              <th className="py-3 px-6 font-medium">Cliente</th>
              <th className="py-3 px-6 font-medium">Fecha y hora</th>
              <th className="py-3 px-6 font-medium">Total</th>
              <th className="py-3 px-6 font-medium">Estado</th>
              <th className="py-3 px-6 font-medium text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cafe-sand/70 text-sm">
            {state.pedidosPaginados.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-12 text-center text-stone-400">
                  No hay pedidos en este momento.
                </td>
              </tr>
            ) : (
              state.pedidosPaginados.map((pedido) => (
                <tr key={pedido.id} className="hover:bg-cafe-crema transition-colors">
                  <td className="py-3.5 px-6 font-mono text-[13px] font-medium text-cafe-oscuro">{pedido.NumPedido || `N° 00${pedido.id}`}</td>
                  <td className="py-3.5 px-6 font-medium text-cafe-ink">{pedido.Cliente_Nombre || `Cliente #${pedido.Cliente_ID}`}</td>
                  <td className="py-3.5 px-6 text-stone-500">{formatearFecha(pedido.Fecha)}</td>
                  <td className="py-3.5 px-6 font-semibold text-cafe-ink tabular-nums">${parseFloat(pedido.PrecioTotal || 0).toFixed(2)}</td>
                  <td className="py-3.5 px-6">
                    <Badge variant={varianteEstado(pedido.Estado)}>{pedido.Estado || 'Pendiente'}</Badge>
                  </td>
                  <td className="py-3.5 px-6 text-center relative">
                    <button
                      onClick={() => actions.setMenuAbierto(state.menuAbierto === pedido.id ? null : pedido.id)}
                      className="w-8 h-8 inline-flex items-center justify-center text-stone-400 hover:text-cafe-ink rounded-lg hover:bg-cafe-mist transition-colors cursor-pointer"
                      aria-label="Acciones del pedido"
                    >
                      <Icon name="more" className="w-5 h-5" />
                    </button>

                    {state.menuAbierto === pedido.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => actions.setMenuAbierto(null)}></div>
                        <div className="absolute right-12 top-2 w-44 bg-white rounded-lg border border-cafe-sand shadow-float p-1 z-20 text-left">
                          <button
                            className="w-full px-3 py-2 text-sm text-cafe-oscuro hover:bg-cafe-mist rounded-md flex items-center gap-2 transition-colors cursor-pointer"
                            onClick={() => actions.abrirModal('detalles', pedido)}
                          >
                            <Icon name="eye" className="w-4 h-4 text-stone-500" /> Ver detalles
                          </button>
                          <button
                            className="w-full px-3 py-2 text-sm text-cafe-oscuro hover:bg-cafe-mist rounded-md flex items-center gap-2 transition-colors cursor-pointer"
                            onClick={() => actions.abrirModal('estado', pedido)}
                          >
                            <Icon name="edit" className="w-4 h-4 text-stone-500" /> Cambiar estado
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
      <Pagination page={state.paginaValida} totalPages={state.totalPaginas} onChange={actions.setPaginaActual}>
        Mostrando {state.totalItems > 0 ? state.indiceInicial + 1 : 0} a {Math.min(state.indiceFinal, state.totalItems)} de {state.totalItems} pedidos
      </Pagination>

      {/* MODAL DETALLES */}
      {state.modalTipo === 'detalles' && (
        <OrderDetailsModal pedido={state.pedidoSeleccionado} onClose={actions.cerrarModal} />
      )}

      {/* MODAL CAMBIO DE ESTADO */}
      {state.modalTipo === 'estado' && state.pedidoSeleccionado && (
        <div 
          className="fixed inset-0 bg-cafe-ink/55 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={actions.cerrarModal}
        >
          <div 
            className="bg-white rounded-xl shadow-float max-w-sm w-full overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5">
              <h4 className="font-semibold text-cafe-ink text-base">Actualizar estado</h4>
              <p className="text-sm text-stone-500 font-mono mt-0.5 mb-4">{state.pedidoSeleccionado.NumPedido}</p>

              <Select
                label="Nuevo estado de preparación"
                value={state.nuevoEstado}
                onChange={(e) => actions.setNuevoEstado(e.target.value)}
              >
                <option value={state.pedidoSeleccionado.Estado}>
                  {state.pedidoSeleccionado.Estado} (actual)
                </option>
                {(SIGUIENTES[state.pedidoSeleccionado.Estado] || []).map((e) => (
                  <option key={e} value={e}>{e}</option>
                ))}
              </Select>
            </div>

            <div className="bg-cafe-crema px-5 py-3 border-t border-cafe-sand flex justify-end gap-2">
              <Button variant="secondary" onClick={actions.cerrarModal}>
                Regresar
              </Button>
              <Button 
                onClick={actions.handleActualizarEstado} 
                disabled={state.guardandoEstado}
              >
                {state.guardandoEstado ? 'Guardando...' : 'Aplicar estado'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
