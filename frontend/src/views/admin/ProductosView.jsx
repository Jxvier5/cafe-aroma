// src/views/ProductosView.jsx
import React from 'react';
import ProductTable from '../../components/products/ProductTable';
import ProductCreateModal from '../../components/products/ProductCreateModal';
import ProductEditModal from '../../components/products/ProductEditModal';
import { useProductModals } from '../../hooks/useProductModals';

export default function ProductosView({ productos, categoriasDisponibles, onProductosActualizados }) {
  const { modals, actions } = useProductModals();

  return (
    <div className="space-y-4 animation-fade-in">
      <ProductTable 
        productos={productos} 
        onNuevoProducto={actions.abrirCrear}
        onEditar={actions.abrirEditar} 
      />

      <ProductCreateModal 
        mostrar={modals.mostrarCrear} 
        onClose={actions.cerrarCrear} 
        categoriasDisponibles={categoriasDisponibles} 
        onProductoCreado={() => { 
          actions.cerrarCrear(); 
          onProductosActualizados(); 
        }} 
      />

      <ProductEditModal 
        mostrar={modals.mostrarEditar} 
        onClose={actions.cerrarEditar} 
        producto={modals.productoAEditar}
        categoriasDisponibles={categoriasDisponibles}
        onProductoActualizado={() => { 
          actions.cerrarEditar(); 
          onProductosActualizados(); 
        }} 
      />
    </div>
  );
}