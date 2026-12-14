// src/components/profile/ChangePasswordModal.jsx
import React, { useState } from 'react';
import { cambiarContrasena } from '../../services/perfil';

export default function ChangePasswordModal({ isOpen, onClose }) {
  const [verActual, setVerActual] = useState(false);
  const [verNueva, setVerNueva] = useState(false);
  const [verConfirmar, setVerConfirmar] = useState(false);

  const [passData, setPassData] = useState({
    contrasena_actual: '',
    contrasena_nueva: '',
    confirmar_contrasena: ''
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [cambiandoPassword, setCambiandoPassword] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    setPassData({ ...passData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (passData.contrasena_nueva !== passData.confirmar_contrasena) {
      setErrorMessage('Las contraseñas nuevas no coinciden');
      return;
    }

    setCambiandoPassword(true);

    try {
      await cambiarContrasena({
        contrasena_actual: passData.contrasena_actual,
        contrasena_nueva: passData.contrasena_nueva
      });

      setSuccessMessage("¡Contraseña actualizada con éxito!");
      setTimeout(() => {
        onClose();
        setPassData({ contrasena_actual: '', contrasena_nueva: '', confirmar_contrasena: '' });
        setSuccessMessage('');
      }, 1500);
    } catch (err) {
      setErrorMessage(err.message || "Error al cambiar la contraseña");
    } finally {
      setCambiandoPassword(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-cafe-foam rounded-[1.6rem] max-w-md w-full p-6 shadow-float border border-white space-y-5">
        <div className="flex justify-between items-center border-b border-cafe-sand pb-3">
          <h3 className="font-display text-xl text-cafe-ink">Cambiar Contraseña</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-cafe-crema text-cafe-dark text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs rounded-2xl font-medium">
            ⚠️ {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs rounded-2xl font-medium">
            ✅ {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* CONTRASEÑA ACTUAL */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-cafe-dark/70">Contraseña Actual</label>
            <div className="relative flex items-center">
              <input
                type={verActual ? "text" : "password"}
                name="contrasena_actual"
                required
                value={passData.contrasena_actual}
                onChange={handleInputChange}
                className="w-full bg-cafe-crema border border-cafe-sand rounded-2xl pl-4 pr-11 py-2.5 text-sm text-cafe-ink outline-none focus:bg-white focus:ring-2 focus:ring-cafe-brand/30"
              />
              <button
                type="button"
                onClick={() => setVerActual(!verActual)}
                className="absolute right-3.5 text-stone-400 hover:text-cafe-dark text-xs p-1 select-none cursor-pointer"
              >
                {verActual ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          {/* NUEVA CONTRASEÑA */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-cafe-dark/70">Nueva Contraseña</label>
            <div className="relative flex items-center">
              <input
                type={verNueva ? "text" : "password"}
                name="contrasena_nueva"
                required
                value={passData.contrasena_nueva}
                onChange={handleInputChange}
                className="w-full bg-cafe-crema border border-cafe-sand rounded-2xl pl-4 pr-11 py-2.5 text-sm text-cafe-ink outline-none focus:bg-white focus:ring-2 focus:ring-cafe-brand/30"
              />
              <button
                type="button"
                onClick={() => setVerNueva(!verNueva)}
                className="absolute right-3.5 text-stone-400 hover:text-cafe-dark text-xs p-1 select-none cursor-pointer"
              >
                {verNueva ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          {/* CONFIRMAR NUEVA CONTRASEÑA */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-cafe-dark/70">Confirmar Nueva Contraseña</label>
            <div className="relative flex items-center">
              <input
                type={verConfirmar ? "text" : "password"}
                name="confirmar_contrasena"
                required
                value={passData.confirmar_contrasena}
                onChange={handleInputChange}
                className="w-full bg-cafe-crema border border-cafe-sand rounded-2xl pl-4 pr-11 py-2.5 text-sm text-cafe-ink outline-none focus:bg-white focus:ring-2 focus:ring-cafe-brand/30"
              />
              <button
                type="button"
                onClick={() => setVerConfirmar(!verConfirmar)}
                className="absolute right-3.5 text-stone-400 hover:text-cafe-dark text-xs p-1 select-none cursor-pointer"
              >
                {verConfirmar ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-cafe-dark hover:bg-cafe-crema rounded-full transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={cambiandoPassword}
              className="bg-cafe-brand hover:bg-cafe-dark text-white font-semibold text-xs px-5 py-2.5 rounded-full shadow-card transition cursor-pointer disabled:opacity-50"
            >
              {cambiandoPassword ? "Actualizando..." : "Actualizar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}