// src/views/PedidosView.jsx
import React from 'react';
import OrderTable from '../../components/orders/OrderTable';

export default function PedidosView({ pedidos = [], onPedidoActualizado }) {
  const listaPedidos = Array.isArray(pedidos) 
    ? pedidos 
    : (pedidos?.data || []);

  return (
    <div className="animation-fade-in p-2 md:p-6">
      <OrderTable 
        pedidos={listaPedidos} 
        onPedidoActualizado={onPedidoActualizado} 
      />
    </div>
  );
}