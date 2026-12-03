// src/components/common/AccessDenied.jsx
import React from 'react';
import Button from '../ui/Button';

export default function AccessDenied({ 
  titulo = '☕ ¡Bienvenido a tu catálogo de Café Aroma!',
  mensaje = 'Pronto diseñaremos tu vista para realizar pedidos aquí.',
  onLogout 
}) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-cafe-crema p-6 text-center">
      <div className="max-w-md bg-white p-8 rounded-2xl border border-gray-100 shadow-md flex flex-col items-center animate-fadeIn">
        
        <div className="w-16 h-16 bg-amber-50 text-amber-700 rounded-full flex items-center justify-center text-3xl mb-4 border border-amber-200/60 shadow-xs">
          🔒
        </div>

        <h1 className="text-xl font-bold text-gray-800 leading-snug">
          {titulo}
        </h1>
        
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          {mensaje}
        </p>

        {onLogout && (
          <div className="mt-6 w-full sm:w-auto">
            <Button onClick={onLogout} variant="primary">
              Cerrar Sesión
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}