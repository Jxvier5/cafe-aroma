// src/layouts/AdminLayout.jsx
import PanelShell from './PanelShell';
import { useAuth } from '../context/AuthContext';
import { useDashboardData } from '../hooks/useDashboardData';
import LoadingScreen from '../components/common/LoadingScreen';

export const ADMIN_LINKS = [
  { to: '/admin', etiqueta: 'Pedidos', icono: 'clipboard', end: true },
  { to: '/admin/productos', etiqueta: 'Productos', icono: 'cup' },
  { to: '/admin/registros', etiqueta: 'Registros', icono: 'archive' },
  { to: '/admin/usuarios', etiqueta: 'Equipo', icono: 'users' },
];

export default function AdminLayout() {
  const { token } = useAuth();
  const datos = useDashboardData(token);
  if (datos.cargando) return <LoadingScreen mensaje="Cargando panel..." />;
  return <PanelShell links={ADMIN_LINKS} perfilPath="/admin/perfil" pedidos={datos.pedidos} outletContext={datos} />;
}
