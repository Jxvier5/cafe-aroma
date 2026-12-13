// src/routes/AdminRoutes.jsx
import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import { AdminPedidosPage, AdminProductosPage, AdminRegistrosPage } from '../views/admin/AdminPages';
import UsuariosView from '../views/admin/UsuariosView';
import PerfilView from '../views/shared/PerfilView';

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<AdminPedidosPage />} />
        <Route path="productos" element={<AdminProductosPage />} />
        <Route path="registros" element={<AdminRegistrosPage />} />
        <Route path="usuarios" element={<UsuariosView />} />
        <Route path="perfil" element={<PerfilView />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}