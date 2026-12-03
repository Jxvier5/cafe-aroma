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
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-5">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <h3 className="text-base font-bold text-[#705238]">🔑 Cambiar Contraseña</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-sm p-1 cursor-pointer"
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
            <label className="block text-xs font-semibold text-gray-500">Contraseña Actual</label>
            <div className="relative flex items-center">
              <input
                type={verActual ? "text" : "password"}
                name="contrasena_actual"
                required
                value={passData.contrasena_actual}
                onChange={handleInputChange}
                className="w-full bg-[#fbf9f5] border border-gray-100 rounded-2xl pl-4 pr-11 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-[#705238]"
              />
              <button
                type="button"
                onClick={() => setVerActual(!verActual)}
                className="absolute right-3.5 text-gray-400 hover:text-gray-600 text-xs p-1 select-none cursor-pointer"
              >
                {verActual ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          {/* NUEVA CONTRASEÑA */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-gray-500">Nueva Contraseña</label>
            <div className="relative flex items-center">
              <input
                type={verNueva ? "text" : "password"}
                name="contrasena_nueva"
                required
                value={passData.contrasena_nueva}
                onChange={handleInputChange}
                className="w-full bg-[#fbf9f5] border border-gray-100 rounded-2xl pl-4 pr-11 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-[#705238]"
              />
              <button
                type="button"
                onClick={() => setVerNueva(!verNueva)}
                className="absolute right-3.5 text-gray-400 hover:text-gray-600 text-xs p-1 select-none cursor-pointer"
              >
                {verNueva ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          {/* CONFIRMAR NUEVA CONTRASEÑA */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-gray-500">Confirmar Nueva Contraseña</label>
            <div className="relative flex items-center">
              <input
                type={verConfirmar ? "text" : "password"}
                name="confirmar_contrasena"
                required
                value={passData.confirmar_contrasena}
                onChange={handleInputChange}
                className="w-full bg-[#fbf9f5] border border-gray-100 rounded-2xl pl-4 pr-11 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-[#705238]"
              />
              <button
                type="button"
                onClick={() => setVerConfirmar(!verConfirmar)}
                className="absolute right-3.5 text-gray-400 hover:text-gray-600 text-xs p-1 select-none cursor-pointer"
              >
                {verConfirmar ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-2xl transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={cambiandoPassword}
              className="bg-[#5c4028] hover:bg-[#47301d] text-white font-medium text-xs px-5 py-2.5 rounded-2xl shadow-sm transition cursor-pointer disabled:opacity-50"
            >
              {cambiandoPassword ? "Actualizando..." : "Actualizar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}