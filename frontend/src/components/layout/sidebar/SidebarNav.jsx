// src/components/layout/Sidebar/SidebarNav.jsx
import React from 'react';

export default function SidebarNav({ vistaActual, setVistaActual }) {
  const links = [
    { id: 'pedidos', etiqueta: 'Pedidos', icono: '📋', vistasActivas: ['pedidos', 'productos'] },
    { id: 'registros', etiqueta: 'Registros', icono: '🍩', vistasActivas: ['registros'] },
  ];

  return (
    <nav className="space-y-1">
      {links.map((link) => {
        const isActive = link.vistasActivas.includes(vistaActual);
        return (
          <button
            key={link.id}
            onClick={() => setVistaActual(link.id)}
            className={`w-full flex items-center space-x-3 px-4 py-2.5 border-l-4 transition-all text-left ${
              isActive
                ? 'bg-gray-50 text-cafe-brand font-semibold border-cafe-brand'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700 border-transparent font-medium'
            }`}
          >
            <span className={`text-lg transition-colors ${isActive ? 'text-cafe-brand' : 'text-gray-400'}`}>
              {link.icono}
            </span>
            <span>{link.etiqueta}</span>
          </button>
        );
      })}
    </nav>
  );
}