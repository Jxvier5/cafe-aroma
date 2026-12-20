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
    <div className="relative min-h-dvh bg-cafe-ink text-white overflow-hidden">
      <img src={BRAND.hero.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-cafe-ink via-cafe-ink/85 to-cafe-ink/50" />

      <div className="relative min-h-dvh max-w-6xl mx-auto px-5 py-8 lg:py-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        <div className="hidden lg:block max-w-lg">
          <img src={BRAND.logo} alt="" className="w-12 h-12 rounded-xl mb-8" />
          <p className="text-cafe-accent text-sm font-medium">{BRAND.slogan}</p>
          <h2 className="text-5xl font-semibold tracking-tight leading-[1.08] mt-3">Pide más rápido, sin filas</h2>
          <span className="block w-14 h-1 rounded-full bg-cafe-brand mt-6" />
          <p className="text-white/75 mt-5 text-lg leading-relaxed">Crea tu cuenta para guardar tu historial y seguir cada pedido hasta que esté listo.</p>
        </div>

        <div className="w-full max-w-md mx-auto lg:mx-0 lg:justify-self-end bg-cafe-ink/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-float">
          <div className="mb-6">
            <img src={BRAND.logo} alt="" className="w-11 h-11 rounded-xl lg:hidden mb-4" />
            <h1 className="text-2xl font-semibold tracking-tight">Crea tu cuenta</h1>
            <p className="text-sm text-white/55 mt-1">Guarda tu historial y pide más rápido</p>
          </div>
          {error && <div className="mb-4 bg-red-500/10 text-red-200 text-sm p-3 rounded-lg border border-red-400/30">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input tone="dark" label="Nombre completo" autoComplete="name" value={f.Nombre} onChange={set('Nombre')} disabled={cargando} required />
            <Input tone="dark" label="Correo" type="email" autoComplete="email" value={f.Correo} onChange={set('Correo')} disabled={cargando} required />
            <Input tone="dark" label={`Contraseña (mín. ${BRAND.passwordMinLength}, letras y números)`} type="password" autoComplete="new-password" value={f.Contrasena} onChange={set('Contrasena')} disabled={cargando} required />
            <Input tone="dark" label="Confirmar contraseña" type="password" autoComplete="new-password" value={f.Confirmar} onChange={set('Confirmar')} disabled={cargando} required />
            <Button type="submit" disabled={cargando} className="w-full h-12 rounded-full">{cargando ? 'Creando cuenta...' : 'Registrarme'}</Button>
          </form>
          <p className="text-center text-sm text-white/55 mt-6">
            ¿Ya tienes cuenta? <Link to="/login" state={state} className="font-semibold text-cafe-accent hover:underline">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
