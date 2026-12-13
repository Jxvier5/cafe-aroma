// src/layouts/StaffLayout.jsx 
import PanelShell from './PanelShell';
import { useOrderQueue } from '../hooks/useOrderQueue';

export const STAFF_LINKS = [
  { to: '/staff', etiqueta: 'Cola', icono: '🔥', end: true },
  { to: '/staff/stock', etiqueta: 'Stock', icono: '📦' },
];

export default function StaffLayout() {
  const cola = useOrderQueue();
  return <PanelShell links={STAFF_LINKS} perfilPath="/staff/perfil" pedidos={cola.pedidos} outletContext={cola} />;
}