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
    <div className="min-h-dvh flex items-center justify-center bg-cafe-crema p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-8">
        <div className="text-center mb-7">
          <img src={BRAND.logo} alt="" className="w-16 h-16 rounded-2xl mx-auto" />
          <h1 className="text-2xl font-bold text-gray-800 mt-3">{BRAND.name}</h1>
          <p className="text-sm text-gray-400 mt-1">Inicia sesión para continuar</p>
        </div>
        {error && <div className="mb-4 bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-lg border border-red-100">⚠️ {error}</div>}
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input label="Correo" type="email" autoComplete="username" placeholder="tu@correo.com" value={correo} onChange={(e) => setCorreo(e.target.value)} required disabled={cargando} />
          <Input label="Contraseña" type="password" autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={cargando} />
          <Button type="submit" disabled={cargando} className="w-full h-11">{cargando ? 'Iniciando sesión...' : 'Entrar'}</Button>
        </form>
        <p className="text-center text-xs text-gray-500 mt-6">
          ¿Primera vez? <Link to="/registro" state={state} className="font-bold text-cafe-brand hover:underline">Crea tu cuenta</Link>
        </p>
        <p className="text-center mt-3"><Link to="/" className="text-xs text-gray-400 hover:text-gray-600">← Volver al inicio</Link></p>
      </div>
    </div>
  );
}