// src/views/admin/PedidosView.jsx
import OrderTable from '../../components/orders/OrderTable';

export default function PedidosView({ pedidos = [], onPedidoActualizado }) {
  return (
    <div className="animate-fadeIn">
      <OrderTable pedidos={pedidos} onPedidoActualizado={onPedidoActualizado} />
    </div>
  );
}
