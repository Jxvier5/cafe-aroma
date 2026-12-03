// src/components/layout/Sidebar/Sidebar.jsx
import React from 'react';
import SidebarHeader from './SidebarHeader';
import SidebarNav from './SidebarNav';
import SidebarUserMenu from './SidebarUserMenu';

export default function Sidebar({ vistaActual, setVistaActual, onLogout }) {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between relative">
      <div className="p-6">
        {/* Componente del Logo */}
        <SidebarHeader />
        
        {/* Componente de Enlaces/Navegación */}
        <SidebarNav vistaActual={vistaActual} setVistaActual={setVistaActual} />
      </div>

      {/* Componente del Perfil de Usuario final */}
      <SidebarUserMenu setVistaActual={setVistaActual} onLogout={onLogout} />
    </aside>
  );
}