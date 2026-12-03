// src/components/profile/ProfileBanner.jsx
import React from 'react';

export default function ProfileBanner({
  nombre,
  fotoUrl,
  portadaUrl,
  subiendoFoto,
  subiendoPortada,
  onFotoChange,
  onPortadaChange,
  fileInputFotoRef,
  fileInputPortadaRef
}) {
  const iniciales = nombre
    ? nombre
        .split(' ')
        .map(n => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : 'U';

  return (
    <div className="relative">
      {/* INPUTS OCULTOS DE ARCHIVOS */}
      <input
        type="file"
        ref={fileInputFotoRef}
        onChange={onFotoChange}
        accept="image/*"
        className="hidden"
      />
      <input
        type="file"
        ref={fileInputPortadaRef}
        onChange={onPortadaChange}
        accept="image/*"
        className="hidden"
      />

      {/* PORTADA */}
      <div
        className="h-48 md:h-56 w-full bg-[#705238] rounded-2xl relative overflow-hidden shadow-inner bg-cover bg-center"
        style={{ backgroundImage: portadaUrl ? `url(${portadaUrl})` : 'none' }}
      >
        {subiendoPortada && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-sm font-medium z-10">
            Subiendo portada...
          </div>
        )}

        <button
          type="button"
          onClick={() => fileInputPortadaRef.current?.click()}
          disabled={subiendoPortada}
          className="absolute bottom-4 right-4 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-medium px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50 select-none"
        >
          ✏️ {subiendoPortada ? "Cargando..." : "Editar Portada"}
        </button>
      </div>

      {/* AVATAR DE PERFIL */}
      <div className="flex items-end gap-4 -mt-16 ml-4 md:ml-8 relative z-10 pointer-events-none">
        <div className="relative group pointer-events-auto">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-3xl bg-[#5c4028] text-white border-4 border-white flex items-center justify-center font-bold text-3xl md:text-4xl shadow-md select-none overflow-hidden relative">
            {fotoUrl ? (
              <img
                src={fotoUrl}
                alt="Foto de Perfil"
                className="w-full h-full object-cover"
              />
            ) : (
              iniciales
            )}

            {subiendoFoto && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-xs text-white text-center p-1">
                Subiendo...
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => fileInputFotoRef.current?.click()}
            disabled={subiendoFoto}
            className="absolute bottom-1 right-1 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-xs text-gray-600 hover:bg-gray-50 border border-gray-100 cursor-pointer disabled:opacity-50"
            title="Cambiar foto de perfil"
          >
            📷
          </button>
        </div>

        <div className="mb-2 pointer-events-auto">
          <h1 className="text-2xl font-bold text-gray-800">{nombre || "Usuario"}</h1>
        </div>
      </div>
    </div>
  );
}