// src/routes/AppRouter.jsx
import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';
import ClientLayout from '../layouts/ClientLayout';
import LoadingScreen from '../components/common/LoadingScreen';
import HomeView from '../views/client/HomeView';
import MenuView from '../views/client/MenuView';
import CartView from '../views/client/CartView';
import CheckoutView from '../views/client/CheckoutView';
import MisPedidosView from '../views/client/MisPedidosView';
import PerfilView from '../views/shared/PerfilView';
import NotFoundView from '../views/shared/NotFoundView';
import LoginView from '../views/auth/LoginView';
import RegisterView from '../views/auth/RegisterView';
import { ROLES, rutaInicialPorRol } from '../utils/roles';

// Los paneles se cargan solo cuando se necesitan (el cliente no descarga código de admin)
const AdminRoutes = lazy(() => import('./AdminRoutes'));
const StaffRoutes = lazy(() => import('./StaffRoutes'));

function SoloInvitados({ children }) {
  const { autenticado, rol } = useAuth();
  return autenticado ? <Navigate to={rutaInicialPorRol(rol)} replace /> : children;
}

export default function AppRouter() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        {/* Público + cliente */}
        <Route element={<ClientLayout />}>
          <Route index element={<HomeView />} />
          <Route path="menu" element={<MenuView />} />
          <Route path="carrito" element={<CartView />} />
          <Route element={<ProtectedRoute />}>
            <Route path="checkout" element={<CheckoutView />} />
            <Route path="mis-pedidos" element={<MisPedidosView />} />
            <Route path="perfil" element={<PerfilView />} />
          </Route>
        </Route>

        {/* Autenticación */}
        <Route path="/login" element={<SoloInvitados><LoginView /></SoloInvitados>} />
        <Route path="/registro" element={<SoloInvitados><RegisterView /></SoloInvitados>} />

        {/* Paneles internos */}
        <Route path="/admin/*" element={<ProtectedRoute roles={[ROLES.ADMIN]}><AdminRoutes /></ProtectedRoute>} />
        <Route path="/staff/*" element={<ProtectedRoute roles={[ROLES.TRABAJADOR]}><StaffRoutes /></ProtectedRoute>} />

        <Route path="*" element={<NotFoundView />} />
      </Routes>
    </Suspense>
  );
}