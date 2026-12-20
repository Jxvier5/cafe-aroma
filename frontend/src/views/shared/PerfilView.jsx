// src/components/views/PerfilView.jsx
import React from 'react';
import ProfileBanner from '../../components/profile/ProfileBanner';
import ChangePasswordModal from '../../components/profile/ChangePasswordModal';
import Icon from '../../components/ui/Icon';
import { useProfile } from '../../hooks/useProfile';

export default function PerfilView({ onProfileUpdated }) {
  const { state, actions } = useProfile(onProfileUpdated);

  if (state.cargando) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center text-stone-500">
        Cargando información del perfil...
      </div>
    );
  }

  const campo = 'w-full bg-white border border-cafe-sand rounded-lg px-3.5 py-2.5 text-sm text-cafe-ink focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 outline-none transition-colors';

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl p-4 md:p-6 shadow-card border border-cafe-sand space-y-6 pb-8">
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
      <div className="pt-2 space-y-5 md:px-2">
        <h2 className="text-xl font-semibold tracking-tight text-cafe-ink">Información de la cuenta</h2>

        <form onSubmit={actions.handleGuardar} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-cafe-oscuro">Nombre completo</label>
              <input
                type="text"
                value={state.profile.nombre}
                onChange={(e) => actions.handleFieldChange('nombre', e.target.value)}
                className={campo}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-cafe-oscuro">Correo electrónico</label>
              <input
                type="email"
                value={state.profile.email}
                onChange={(e) => actions.handleFieldChange('email', e.target.value)}
                className={campo}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-cafe-oscuro">Contraseña</label>
              <input
                type="password"
                value="********"
                disabled
                className="w-full bg-cafe-mist border border-cafe-sand rounded-lg px-3.5 py-2.5 text-sm text-stone-400 cursor-not-allowed select-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-cafe-oscuro">Número</label>
              <input
                type="text"
                value={state.profile.telefono}
                onChange={(e) => actions.handleFieldChange('telefono', e.target.value)}
                className={campo}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-cafe-sand">
            <button
              type="submit"
              disabled={state.guardando}
              className="mt-4 bg-cafe-brand hover:bg-cafe-deep text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            >
              {state.guardando ? "Guardando..." : "Guardar cambios"}
            </button>

            <button
              type="button"
              onClick={() => actions.setIsModalOpen(true)}
              className="mt-4 inline-flex items-center gap-2 bg-white hover:bg-cafe-mist text-cafe-oscuro border border-cafe-sand font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              <Icon name="lock" className="w-4 h-4" /> Cambiar contraseña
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
