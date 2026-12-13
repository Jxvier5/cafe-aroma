// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { rutaInicialPorRol } from '../utils/roles';

/** <ProtectedRoute roles={['admin']}>…</ProtectedRoute> o como layout-route con <Outlet/>.
 *  Sin sesión → /login (guardando a dónde iba). Rol incorrecto → su pantalla de inicio.
 *  Se usa `replace` para que el botón "Atrás" no vuelva a una ruta bloqueada. */
export default function ProtectedRoute({ roles, children }) {
  const { autenticado, rol } = useAuth();
  const location = useLocation();

  if (!autenticado) return <Navigate to="/login" replace state={{ from: location }} />;
  if (roles && !roles.includes(rol)) return <Navigate to={rutaInicialPorRol(rol)} replace />;
  return children ?? <Outlet />;
}