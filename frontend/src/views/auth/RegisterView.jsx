// src/views/auth/RegisterView.jsx — registro rápido (siempre crea rol "cliente")
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { BRAND } from '../../config/brandConfig';
import { esEmailValido, validarPassword } from '../../utils/validators';

export default function RegisterView() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [f, setF] = useState({ Nombre: '', Correo: '', Contrasena: '', Confirmar: '' });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err =
      (f.Nombre.trim().length < 2 && 'Escribe tu nombre.') ||
      (!esEmailValido(f.Correo.trim()) && 'Correo no válido.') ||
      validarPassword(f.Contrasena) ||
      (f.Contrasena !== f.Confirmar && 'Las contraseñas no coinciden.') || '';
    if (err) return setError(err);
    setError('');
    setCargando(true);
    try {
      await registrar({ Nombre: f.Nombre.trim(), Correo: f.Correo.trim(), Contrasena: f.Contrasena });
      navigate(state?.from?.pathname || '/', { replace: true });
    } catch (er) {
      setError(er.message);
      setCargando(false);
    }
  };

  return (
    <div className="min-h-dvh flex items-center justify-center bg-cafe-crema p-4">
      <div className="w-full max-w-md bg-cafe-foam rounded-[1.75rem] shadow-float p-6 sm:p-8">
        <div className="mb-6">
          <img src={BRAND.logo} alt="" className="w-12 h-12 rounded-2xl" />
          <h1 className="font-display text-3xl text-cafe-ink mt-4">Crea tu cuenta</h1>
          <p className="text-sm text-stone-500 mt-1">Guarda tu historial y pide más rápido</p>
        </div>
        {error && <div className="mb-4 bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-2xl border border-red-100">⚠️ {error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nombre completo" autoComplete="name" value={f.Nombre} onChange={set('Nombre')} disabled={cargando} required />
          <Input label="Correo" type="email" autoComplete="email" value={f.Correo} onChange={set('Correo')} disabled={cargando} required />
          <Input label={`Contraseña (mín. ${BRAND.passwordMinLength}, letras y números)`} type="password" autoComplete="new-password" value={f.Contrasena} onChange={set('Contrasena')} disabled={cargando} required />
          <Input label="Confirmar contraseña" type="password" autoComplete="new-password" value={f.Confirmar} onChange={set('Confirmar')} disabled={cargando} required />
          <Button type="submit" disabled={cargando} className="w-full h-12 rounded-full">{cargando ? 'Creando cuenta...' : 'Registrarme'}</Button>
        </form>
        <p className="text-center text-xs text-stone-500 mt-6">
          ¿Ya tienes cuenta? <Link to="/login" state={state} className="font-bold text-cafe-brand hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
