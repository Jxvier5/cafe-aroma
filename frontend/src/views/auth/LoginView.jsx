// src/views/LoginView.jsx
import React, { useState } from 'react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { authService } from '../../services/auth';

export default function LoginView({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const data = await authService.login(username, password);
      onLoginSuccess(data.user.Rol || 'cliente');
    } catch (err) {
      setError('Usuario o contraseña incorrectos. Inténtalo de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-cafe-crema p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-xl p-8 text-left">
        
        {/* Logo / Encabezado */}
        <div className="text-center mb-8">
          <span className="text-5xl">☕</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-3 font-sans">Café Aroma</h1>
          <p className="text-sm text-gray-400 font-medium mt-1">Inicia sesión para continuar</p>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-lg border border-red-100">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input 
            label="Usuario o Correo" 
            type="text" 
            placeholder="Introduce tu usuario" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={cargando}
          />

          <Input 
            label="Contraseña" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={cargando}
          />

          <div className="pt-2">
            <Button 
              type="submit" 
              className="w-full bg-[#4a3728] hover:bg-[#38291e] text-white py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm flex items-center justify-center cursor-pointer h-11"
              disabled={cargando}
            >
              {cargando ? 'Iniciando sesión...' : 'Entrar'}
            </Button>
          </div>
        </form>

      </div>
    </div>
  );
}