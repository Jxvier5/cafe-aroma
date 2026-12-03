// src/components/common/LoadingScreen.jsx
import React from 'react';

export default function LoadingScreen({ mensaje = 'Cargando Cafetería...' }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-cafe-crema p-4">
      <div className="flex flex-col items-center text-center">
        <div className="text-5xl animate-bounce select-none">
          ☕
        </div>
        
        <p className="text-cafe-oscuro font-bold text-lg mt-4 animate-pulse tracking-wide">
          {mensaje}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Preparando los mejores granos para ti...
        </p>
      </div>
    </div>
  );
}