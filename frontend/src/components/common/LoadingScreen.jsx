// src/components/common/LoadingScreen.jsx
import React from 'react';

export default function LoadingScreen({ mensaje = 'Cargando Cafetería...' }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-cafe-crema p-4">
      <div className="flex flex-col items-center text-center">
        <span className="w-10 h-10 rounded-full border-[3px] border-cafe-sand border-t-cafe-brand animate-spin" />
        <p className="text-cafe-ink font-medium mt-5">{mensaje}</p>
        <p className="text-sm text-stone-500 mt-1">Preparando los mejores granos para ti...</p>
      </div>
    </div>
  );
}
