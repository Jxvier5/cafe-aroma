// src/views/auth/LoginView.jsx
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { BRAND } from '../../config/brandConfig';
import { ROLES, rutaInicialPorRol } from '../../utils/roles';

export default function LoginView() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      const rol = await login(correo.trim(), password);
      const destino = rol === ROLES.CLIENTE ? state?.from?.pathname || '/' : rutaInicialPorRol(rol);
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message);
      setCargando(false);
    }
  };

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-2 bg-cafe-crema">
      <div className="relative hidden lg:block">
        <img src={BRAND.hero.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-ink via-cafe-ink/40 to-cafe-ink/20" />
        <div className="relative h-full flex flex-col justify-end p-12 text-white">
          <img src={BRAND.logo} alt="" className="w-14 h-14 rounded-2xl mb-6" />
          <p className="text-cafe-accent text-sm font-bold">{BRAND.slogan}</p>
          <h2 className="font-display text-5xl mt-2 leading-tight">{BRAND.hero.title}</h2>
          <p className="text-white/80 mt-3 max-w-md">{BRAND.hero.text}</p>
        </div>
      </div>
      <div className="min-h-dvh flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-cafe-foam rounded-[1.75rem] shadow-float p-6 sm:p-8">
          <div className="text-center mb-7 lg:text-left">
            <img src={BRAND.logo} alt="" className="w-14 h-14 rounded-2xl mx-auto lg:mx-0 lg:hidden" />
            <h1 className="font-display text-3xl text-cafe-ink mt-3 lg:mt-0">{BRAND.name}</h1>
            <p className="text-sm text-stone-500 mt-1">Inicia sesión para continuar</p>
          </div>
          {error && <div className="mb-4 bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-2xl border border-red-100">⚠️ {error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Correo" type="email" autoComplete="username" placeholder="tu@correo.com" value={correo} onChange={(e) => setCorreo(e.target.value)} required disabled={cargando} />
            <Input label="Contraseña" type="password" autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={cargando} />
            <Button type="submit" disabled={cargando} className="w-full h-12 rounded-full">{cargando ? 'Iniciando sesión...' : 'Entrar'}</Button>
          </form>
          <p className="text-center text-xs text-stone-500 mt-6">
            ¿Primera vez? <Link to="/registro" state={state} className="font-bold text-cafe-brand hover:underline">Crea tu cuenta</Link>
          </p>
          <p className="text-center mt-3"><Link to="/" className="text-xs text-stone-400 hover:text-cafe-dark">← Volver al inicio</Link></p>
        </div>
      </div>
    </div>
  );
}
