// src/components/views/PerfilView.jsx
import React from 'react';
import ProfileBanner from '../../components/profile/ProfileBanner';
import ChangePasswordModal from '../../components/profile/ChangePasswordModal';
import { useProfile } from '../../hooks/useProfile';

export default function PerfilView({ onProfileUpdated }) {
  const { state, actions } = useProfile(onProfileUpdated);

  if (state.cargando) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center text-stone-500 font-medium">
        Cargando información del perfil...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-cafe-foam rounded-[1.75rem] p-5 md:p-8 shadow-card border border-white space-y-6 pb-10">
      {/* BANNER Y AVATAR */}
      <ProfileBanner
        nombre={state.profile.nombre}
        fotoUrl={state.fotoUrl}
        portadaUrl={state.portadaUrl}
        subiendoFoto={state.subiendoFoto}
        subiendoPortada={state.subiendoPortada}
        onFotoChange={actions.handleFileFotoChange}
        onPortadaChange={actions.handleFilePortadaChange}
        fileInputFotoRef={state.fileInputFotoRef}
        fileInputPortadaRef={state.fileInputPortadaRef}
      />

      {/* FORMULARIO */}
      <div className="pt-2 space-y-6">
        <h2 className="font-display text-2xl text-cafe-ink">Información de la Cuenta</h2>

        <form onSubmit={actions.handleGuardar} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-cafe-dark/70">Nombre Completo</label>
              <input
                type="text"
                value={state.profile.nombre}
                onChange={(e) => actions.handleFieldChange('nombre', e.target.value)}
                className="w-full bg-cafe-crema border border-cafe-sand rounded-2xl px-4 py-3 text-sm text-cafe-ink font-medium focus:bg-white focus:ring-2 focus:ring-cafe-brand/30 outline-none transition"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-cafe-dark/70">Correo Electrónico</label>
              <input
                type="email"
                value={state.profile.email}
                onChange={(e) => actions.handleFieldChange('email', e.target.value)}
                className="w-full bg-cafe-crema border border-cafe-sand rounded-2xl px-4 py-3 text-sm text-cafe-ink font-medium focus:bg-white focus:ring-2 focus:ring-cafe-brand/30 outline-none transition"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-cafe-dark/70">Contraseña</label>
              <input
                type="password"
                value="********"
                disabled
                className="w-full bg-cafe-crema border border-cafe-sand rounded-2xl px-4 py-3 text-sm text-stone-400 font-medium cursor-not-allowed select-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-cafe-dark/70">Número</label>
              <input
                type="text"
                value={state.profile.telefono}
                onChange={(e) => actions.handleFieldChange('telefono', e.target.value)}
                className="w-full bg-cafe-crema border border-cafe-sand rounded-2xl px-4 py-3 text-sm text-cafe-ink font-medium focus:bg-white focus:ring-2 focus:ring-cafe-brand/30 outline-none transition"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={state.guardando}
              className="bg-cafe-brand hover:bg-cafe-dark text-white font-semibold text-xs px-5 py-3 rounded-full shadow-card transition cursor-pointer disabled:opacity-50"
            >
              💾 {state.guardando ? "Guardando..." : "Guardar Cambios"}
            </button>

            <button
              type="button"
              onClick={() => actions.setIsModalOpen(true)}
              className="bg-white hover:bg-cafe-crema text-cafe-dark border border-cafe-sand font-semibold text-xs px-5 py-3 rounded-full transition cursor-pointer"
            >
              🔑 Cambiar contraseña
            </button>
          </div>
        </form>
      </div>

      {/* MODAL */}
      <ChangePasswordModal
        isOpen={state.isModalOpen}
        onClose={() => actions.setIsModalOpen(false)}
      />
    </div>
  );
}