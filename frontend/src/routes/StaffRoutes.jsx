// src/routes/StaffRoutes.jsx
import { Navigate, Route, Routes } from 'react-router-dom';
import StaffLayout from '../layouts/StaffLayout';
import StaffQueueView from '../views/staff/StaffQueueView';
import StaffStockView from '../views/staff/StaffStockView';
import PerfilView from '../views/shared/PerfilView';

export default function StaffRoutes() {
  return (
    <Routes>
      <Route element={<StaffLayout />}>
        <Route index element={<StaffQueueView />} />
        <Route path="stock" element={<StaffStockView />} />
        <Route path="perfil" element={<PerfilView />} />
        <Route path="*" element={<Navigate to="/staff" replace />} />
      </Route>
    </Routes>
  );
}