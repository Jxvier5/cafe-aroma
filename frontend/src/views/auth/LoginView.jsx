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
    <div className="relative min-h-dvh bg-cafe-ink text-white overflow-hidden">
      <img src={BRAND.hero.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-cafe-ink via-cafe-ink/85 to-cafe-ink/50" />

      <div className="relative min-h-dvh max-w-6xl mx-auto px-5 py-8 lg:py-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        <div className="hidden lg:block max-w-lg">
          <img src={BRAND.logo} alt="" className="w-12 h-12 rounded-xl mb-8" />
          <p className="text-cafe-accent text-sm font-medium">{BRAND.slogan}</p>
          <h2 className="text-5xl font-semibold tracking-tight leading-[1.08] mt-3">{BRAND.hero.title}</h2>
          <span className="block w-14 h-1 rounded-full bg-cafe-brand mt-6" />
          <p className="text-white/75 mt-5 text-lg leading-relaxed">{BRAND.hero.text}</p>
        </div>

        <div className="w-full max-w-md mx-auto lg:mx-0 lg:justify-self-end bg-cafe-ink/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-float">
          <div className="mb-7">
            <img src={BRAND.logo} alt="" className="w-11 h-11 rounded-xl lg:hidden mb-4" />
            <h1 className="text-2xl font-semibold tracking-tight">Bienvenido de vuelta</h1>
            <p className="text-sm text-white/55 mt-1">Inicia sesión en tu cuenta de {BRAND.name}</p>
          </div>
          {error && <div className="mb-4 bg-red-500/10 text-red-200 text-sm p-3 rounded-lg border border-red-400/30">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input tone="dark" label="Correo" type="email" autoComplete="username" placeholder="tu@correo.com" value={correo} onChange={(e) => setCorreo(e.target.value)} required disabled={cargando} />
            <Input tone="dark" label="Contraseña" type="password" autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={cargando} />
            <Button type="submit" disabled={cargando} className="w-full h-12 rounded-full">{cargando ? 'Iniciando sesión...' : 'Entrar'}</Button>
          </form>
          <p className="text-center text-sm text-white/55 mt-6">
            ¿Primera vez? <Link to="/registro" state={state} className="font-semibold text-cafe-accent hover:underline">Crea tu cuenta</Link>
          </p>
          <p className="text-center mt-3"><Link to="/" className="text-sm text-white/40 hover:text-white/80 transition-colors">Volver al inicio</Link></p>
        </div>
      </div>
    </div>
  );
}
