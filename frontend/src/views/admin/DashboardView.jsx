// src/views/DashboardView.jsx
import React from 'react';
import Card from '../../components/ui/Card';
import PedidosView from './PedidosView';
import ProductosView from './ProductosView';

export default function DashboardView({
  vistaActual,
  setVistaActual,
  pedidos,
  productos,
  ventasHoy = 0,
  bajoStock = 0,
  categoriasDisponibles,
  ordenesActivas = 0,
  recargarPedidos,
  recargarProductos
}) {
  const totalVentas = Number(ventasHoy || 0).toFixed(2);

  return (
    <>
      {/* Pestañas de Navegación internas del Dashboard */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex space-x-4">
          <button 
            onClick={() => setVistaActual('pedidos')} 
            className={`px-4 py-2 font-semibold rounded-lg transition ${
              vistaActual === 'pedidos' ? 'bg-cafe-oscuro text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            📦 Gestión de Pedidos
          </button>
          <button 
            onClick={() => setVistaActual('productos')} 
            className={`px-4 py-2 font-semibold rounded-lg transition ${
              vistaActual === 'productos' ? 'bg-cafe-oscuro text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            ☕ Inventario de Productos
          </button>
        </div>
      </div>
      
      {/* KPIs Globales del Día */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Ventas del Día" value={`$${totalVentas}`} icon="💰" description="Solo hoy" />
        <Card title="Órdenes Activas" value={ordenesActivas} icon="🔥" description="En preparación" />
        <Card title="Bajo Stock" value={bajoStock} icon="⚠️" description={`${bajoStock} productos críticos`} />
      </div>

      {/* Subvistas de la gestión diaria */}
      {vistaActual === 'pedidos' ? (
        <PedidosView pedidos={pedidos} onPedidoActualizado={recargarPedidos} />
      ) : (
        <ProductosView 
          productos={productos} 
          categoriasDisponibles={categoriasDisponibles} 
          onProductosActualizados={recargarProductos} 
        />
      )}
    </>
  );
}