// src/components/products/ProductTable.jsx
import React from 'react';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import Pagination from '../ui/Pagination';
import { useProductTable } from '../../hooks/useProductTable';

export default function ProductTable({ productos, onNuevoProducto, onEditar }) {
  const { state, actions } = useProductTable(productos);

  return (
    <div className="bg-white rounded-xl border border-cafe-sand shadow-card overflow-hidden text-left">
      {/* CABECERA INTEGRADA */}
      <div className="px-4 sm:px-6 py-4 border-b border-cafe-sand">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          {/* FILTROS */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 flex-1 lg:flex-initial">
            {/* 1. Buscador de Texto */}
            <div className="relative w-full sm:w-64 h-10">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-stone-400">
                <Icon name="search" className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Buscar producto"
                className="w-full h-full pl-9 pr-3 border border-cafe-sand rounded-lg text-sm bg-white placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15"
                value={state.busqueda}
                onChange={(e) => actions.setBusqueda(e.target.value)}
              />
            </div>

            {/* 2. Selector de Categorías */}
            <select
              className="w-full sm:w-48 h-10 px-3 border border-cafe-sand rounded-lg text-sm bg-white focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 text-cafe-oscuro cursor-pointer"
              value={state.categoria}
              onChange={(e) => actions.setCategoria(e.target.value)}
            >
              <option value="">Todas las categorías</option>
              {state.categoriasUnicas.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* 3. Switch "Bajo Stock" */}
            <label className="relative inline-flex items-center cursor-pointer select-none h-10 self-start sm:self-auto">
              <input
                type="checkbox"
                checked={state.soloBajoStock}
                onChange={(e) => actions.setSoloBajoStock(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative w-10 h-[22px] bg-cafe-sand rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-cafe-brand/50 peer-checked:after:translate-x-[18px] after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-4 after:w-4 after:shadow-sm after:transition-all peer-checked:bg-cafe-brand transition-colors"></div>
              <span className="ms-2.5 text-sm font-medium text-cafe-oscuro">
                Solo bajo stock
              </span>
            </label>
          </div>

          {/* ACCIÓN */}
          <div className="flex justify-end">
            <Button
              onClick={onNuevoProducto}
              className="h-10 w-full sm:w-auto"
            >
              <Icon name="plus" className="w-4 h-4" /> Nuevo producto
            </Button>
          </div>
        </div>
      </div>

      {/* Tabla de Datos */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-cafe-crema text-stone-500 text-sm border-b border-cafe-sand">
              <th className="py-3 px-6 font-medium">Nombre</th>
              <th className="py-3 px-4 font-medium">Categoría</th>
              <th className="py-3 px-4 font-medium">Precio</th>
              <th className="py-3 px-4 font-medium">Stock</th>
              <th className="py-3 px-4 font-medium">Estado</th>
              <th className="py-3 px-6 font-medium text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cafe-sand/70 text-sm text-cafe-oscuro">
            {state.productosPaginados.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-12 text-center text-stone-400">
                  No se encontraron productos.
                </td>
              </tr>
            ) : (
              state.productosPaginados.map((producto) => (
                <tr
                  key={producto.id || producto.ID}
                  className="hover:bg-cafe-crema transition-colors"
                >
                  <td className="py-3.5 px-6 font-medium text-cafe-ink">{producto.Nombre}</td>
                  <td className="py-3.5 px-4 text-stone-500">{producto.Categoria}</td>
                  <td className="py-3.5 px-4 font-semibold text-cafe-ink tabular-nums">
                    ${parseFloat(producto.Precio || 0).toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 text-stone-600 tabular-nums">{producto.Cantidad} uds</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        producto.Disponible ? 'text-emerald-700' : 'text-stone-500'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${producto.Disponible ? 'bg-emerald-500' : 'bg-stone-300'}`} />
                      {producto.Disponible ? 'Disponible' : 'No disponible'}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-center">
                    <button
                      onClick={() => onEditar(producto)}
                      className="inline-flex items-center gap-1.5 text-cafe-oscuro hover:text-cafe-brand font-medium text-sm px-3 py-1.5 rounded-lg border border-cafe-sand hover:border-cafe-brand/40 bg-white transition-colors cursor-pointer"
                    >
                      <Icon name="edit" className="w-3.5 h-3.5" /> Editar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <Pagination page={state.paginaActual} totalPages={state.totalPaginas} onChange={actions.setPaginaActual}>
        Mostrando {state.totalItems === 0 ? 0 : (state.indiceInicial || 0) + 1} a {Math.min(state.indiceFinal || 0, state.totalItems)} de {state.totalItems} productos
      </Pagination>
    </div>
  );
}
