// src/views/admin/AdminPages.jsx 
import { useOutletContext } from 'react-router-dom';
import Card from '../../components/ui/Card';
import PedidosView from './PedidosView';
import ProductosView from './ProductosView';
import RegistrosView from './RegistrosView';
import { formatearDinero } from '../../utils/formatters';

export function AdminPedidosPage() {
  const d = useOutletContext();
  return (
    <div className="space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6">
        <Card title="Ventas del Día" value={formatearDinero(d.ventasHoy)} icon="💰" description="Pedidos entregados hoy" />
        <Card title="Órdenes Activas" value={d.ordenesActivas} icon="🔥" description="En cola o preparación" />
        <Card title="Bajo Stock" value={d.bajoStock} icon="⚠️" description={`${d.bajoStock} productos críticos`} />
      </div>
      <PedidosView pedidos={d.pedidos} onPedidoActualizado={d.recargarPedidos} />
    </div>
  );
}

export function AdminProductosPage() {
  const d = useOutletContext();
  return <ProductosView productos={d.productos} categoriasDisponibles={d.categoriasDisponibles} onProductosActualizados={d.recargarProductos} />;
}

export function AdminRegistrosPage() {
  const d = useOutletContext();
  return <RegistrosView pedidos={d.pedidos} />;
}