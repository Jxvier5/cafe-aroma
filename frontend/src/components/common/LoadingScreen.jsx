// src/components/common/LoadingScreen.jsx
import React from 'react';

export default function LoadingScreen({ mensaje = 'Cargando Cafetería...' }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-cafe-crema p-4">
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-3xl bg-cafe-dark text-cafe-accent flex items-center justify-center shadow-float animate-bounce">
          <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M6 9h10v5a5 5 0 0 1-10 0V9z" />
            <path d="M16 10h2.2a2.3 2.3 0 0 1 0 4.6H16" strokeLinecap="round" />
            <path d="M8 5c.5 1-.4 1.3 0 2.4M12 5c.5 1-.4 1.3 0 2.4" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-cafe-oscuro font-bold text-lg mt-4 animate-pulse">
          {mensaje}
        </p>
        <p className="text-xs text-stone-500 mt-1">
          Preparando los mejores granos para ti...
        </p>
      </div>
    </div>
  );
}
