// src/components/profile/ProfileBanner.jsx
import React from 'react';
import Icon from '../ui/Icon';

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
        className="h-40 md:h-52 w-full bg-cafe-dark rounded-xl relative overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: portadaUrl ? `url(${portadaUrl})` : 'none' }}
      >
        {subiendoPortada && (
          <div className="absolute inset-0 bg-cafe-ink/60 flex items-center justify-center text-white text-sm font-medium z-10">
            Subiendo portada...
          </div>
        )}

        <button
          type="button"
          onClick={() => fileInputPortadaRef.current?.click()}
          disabled={subiendoPortada}
          className="absolute bottom-3 right-3 z-20 bg-white/90 hover:bg-white text-cafe-ink text-sm font-medium px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50 select-none"
        >
          <Icon name="camera" className="w-4 h-4" /> {subiendoPortada ? "Cargando..." : "Editar portada"}
        </button>
      </div>

      {/* AVATAR DE PERFIL */}
      <div className="flex items-end gap-4 -mt-14 ml-4 md:ml-8 relative z-10 pointer-events-none">
        <div className="relative group pointer-events-auto">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-cafe-brand text-white border-4 border-white flex items-center justify-center font-semibold text-3xl md:text-4xl select-none overflow-hidden relative">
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
              <div className="absolute inset-0 bg-cafe-ink/60 flex items-center justify-center text-xs text-white text-center p-1">
                Subiendo...
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => fileInputFotoRef.current?.click()}
            disabled={subiendoFoto}
            className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full shadow-card flex items-center justify-center text-cafe-oscuro hover:bg-cafe-mist border border-cafe-sand cursor-pointer disabled:opacity-50 transition-colors"
            title="Cambiar foto de perfil"
            aria-label="Cambiar foto de perfil"
          >
            <Icon name="camera" className="w-4 h-4" />
          </button>
        </div>

        <div className="mb-3 pointer-events-auto">
          <h1 className="text-2xl font-semibold tracking-tight text-cafe-ink">{nombre || "Usuario"}</h1>
        </div>
      </div>
    </div>
  );
}
