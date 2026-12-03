// src/components/products/ProductTable.jsx
import React from 'react';
import Button from '../ui/Button';
import { useProductTable } from '../../hooks/useProductTable';

export default function ProductTable({ productos, onNuevoProducto, onEditar }) {
  const { state, actions } = useProductTable(productos);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden text-left">
      {/* CABECERA INTEGRADA */}
      <div className="p-4 border-b border-gray-200 bg-gray-50/50">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          {/* FILTROS */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-5 flex-1 lg:flex-initial">
            {/* 1. Buscador de Texto */}
            <div className="relative w-full sm:w-64 h-10">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                🔍
              </span>
              <input
                type="text"
                placeholder="Buscar producto..."
                className="w-full h-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-[#4a3728]"
                value={state.busqueda}
                onChange={(e) => actions.setBusqueda(e.target.value)}
              />
            </div>

            {/* 2. Selector de Categorías */}
            <select
              className="w-full sm:w-48 h-10 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-[#4a3728] text-gray-700 font-medium cursor-pointer"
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
            <label className="relative inline-flex items-center cursor-pointer select-none h-10 py-2 self-start sm:self-auto">
              <input
                type="checkbox"
                checked={state.soloBajoStock}
                onChange={(e) => actions.setSoloBajoStock(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4a3728]"></div>
              <span className="ms-3 text-sm font-semibold text-gray-600 flex items-center gap-1">
                ⚠️ Bajo Stock
              </span>
            </label>
          </div>

          {/* ACCIÓN */}
          <div className="flex justify-end">
            <Button
              onClick={onNuevoProducto}
              className="bg-[#4a3728] hover:bg-[#38291e] text-white px-4 py-2 h-10 rounded-lg text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-1.5 w-full sm:w-auto cursor-pointer"
            >
              ➕ Nuevo Producto
            </Button>
          </div>
        </div>
      </div>

      {/* Tabla de Datos */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-gray-500 text-xs font-bold uppercase border-b border-gray-200">
              <th className="p-4 pl-6">Nombre</th>
              <th className="p-4">Categoría</th>
              <th className="p-4">Precio</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Estado</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {state.productosPaginados.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-400 font-medium">
                  No se encontraron productos.
                </td>
              </tr>
            ) : (
              state.productosPaginados.map((producto) => (
                <tr
                  key={producto.id || producto.ID}
                  className="hover:bg-gray-50/30 transition-colors"
                >
                  <td className="p-4 pl-6 font-semibold text-gray-900">{producto.Nombre}</td>
                  <td className="p-4 text-gray-500">{producto.Categoria}</td>
                  <td className="p-4 font-mono font-semibold text-gray-700">
                    ${parseFloat(producto.Precio || 0).toFixed(2)}
                  </td>
                  <td className="p-4 font-medium text-gray-600">{producto.Cantidad} uds</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        producto.Disponible
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {producto.Disponible ? 'Disponible' : 'No disponible'}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => onEditar(producto)}
                      className="text-[#4a3728] hover:text-[#38291e] font-bold text-xs bg-amber-50 hover:bg-amber-100/70 px-3.5 py-1.5 rounded-lg transition cursor-pointer"
                    >
                      ✏️ Editar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="p-4 bg-gray-50/30 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-500 font-medium">
        <div>
          Mostrando {state.totalItems === 0 ? 0 : (state.indiceInicial || 0) + 1} a {Math.min(state.indiceFinal || 0, state.totalItems)} de {state.totalItems} productos
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            disabled={state.paginaActual === 1}
            onClick={() => actions.setPaginaActual(1)}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white transition font-semibold cursor-pointer"
          >
            «
          </button>

          <button
            disabled={state.paginaActual === 1}
            onClick={() => actions.setPaginaActual((p) => Math.max(p - 1, 1))}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white transition font-semibold cursor-pointer"
          >
            ‹
          </button>

          <span className="px-3 py-1.5 bg-gray-100 rounded-lg text-gray-600 font-semibold text-xs sm:text-sm">
            Pág. {state.paginaActual} de {state.totalPaginas}
          </span>

          <button
            disabled={state.paginaActual === state.totalPaginas}
            onClick={() => actions.setPaginaActual((p) => Math.min(p + 1, state.totalPaginas))}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white transition font-semibold cursor-pointer"
          >
            ›
          </button>

          <button
            disabled={state.paginaActual === state.totalPaginas}
            onClick={() => actions.setPaginaActual(state.totalPaginas)}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white transition font-semibold cursor-pointer"
          >
            »
          </button>
        </div>
      </div>
    </div>
  );
}