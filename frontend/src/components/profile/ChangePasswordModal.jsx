// src/components/profile/ChangePasswordModal.jsx
import React, { useState } from 'react';
import { cambiarContrasena } from '../../services/perfil';
import Icon from '../ui/Icon';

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

  const inputCls = 'w-full bg-white border border-cafe-sand rounded-lg pl-3.5 pr-11 py-2.5 text-sm text-cafe-ink outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 transition-colors';
  const eyeCls = 'absolute right-2 w-8 h-8 flex items-center justify-center text-stone-400 hover:text-cafe-ink select-none cursor-pointer rounded-md';

  return (
    <div className="fixed inset-0 bg-cafe-ink/55 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-float space-y-5">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-cafe-ink">Cambiar contraseña</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 -mr-1.5 flex items-center justify-center rounded-lg text-stone-400 hover:text-cafe-ink hover:bg-cafe-mist cursor-pointer transition-colors"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-lg flex items-center gap-2">
            <Icon name="check" className="w-4 h-4" /> {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* CONTRASEÑA ACTUAL */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-cafe-oscuro">Contraseña actual</label>
            <div className="relative flex items-center">
              <input
                type={verActual ? "text" : "password"}
                name="contrasena_actual"
                required
                value={passData.contrasena_actual}
                onChange={handleInputChange}
                className={inputCls}
              />
              <button type="button" onClick={() => setVerActual(!verActual)} className={eyeCls} aria-label={verActual ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
                <Icon name={verActual ? "eyeOff" : "eye"} className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* NUEVA CONTRASEÑA */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-cafe-oscuro">Nueva contraseña</label>
            <div className="relative flex items-center">
              <input
                type={verNueva ? "text" : "password"}
                name="contrasena_nueva"
                required
                value={passData.contrasena_nueva}
                onChange={handleInputChange}
                className={inputCls}
              />
              <button type="button" onClick={() => setVerNueva(!verNueva)} className={eyeCls} aria-label={verNueva ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
                <Icon name={verNueva ? "eyeOff" : "eye"} className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* CONFIRMAR NUEVA CONTRASEÑA */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-cafe-oscuro">Confirmar nueva contraseña</label>
            <div className="relative flex items-center">
              <input
                type={verConfirmar ? "text" : "password"}
                name="confirmar_contrasena"
                required
                value={passData.confirmar_contrasena}
                onChange={handleInputChange}
                className={inputCls}
              />
              <button type="button" onClick={() => setVerConfirmar(!verConfirmar)} className={eyeCls} aria-label={verConfirmar ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
                <Icon name={verConfirmar ? "eyeOff" : "eye"} className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-cafe-oscuro border border-cafe-sand hover:bg-cafe-mist rounded-lg transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={cambiandoPassword}
              className="bg-cafe-brand hover:bg-cafe-deep text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            >
              {cambiandoPassword ? "Actualizando..." : "Actualizar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
