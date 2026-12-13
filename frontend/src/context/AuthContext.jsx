// src/context/AuthContext.jsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/auth';

const AuthContext = createContext(null);

const leerSesion = () => ({
  token: localStorage.getItem('token'),
  nombre: localStorage.getItem('user_name') || '',
  rol: (localStorage.getItem('user_role') || '').toLowerCase(),
});

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(leerSesion);
  const refrescar = useCallback(() => setSesion(leerSesion()), []);

  useEffect(() => {
    // 'userUpdated' lo emite useProfile; 'auth:expired' lo emite apiClient ante un 401
    const eventos = ['storage', 'userUpdated', 'auth:expired'];
    eventos.forEach((e) => window.addEventListener(e, refrescar));
    return () => eventos.forEach((e) => window.removeEventListener(e, refrescar));
  }, [refrescar]);

  const login = useCallback(async (correo, contrasena) => {
    const data = await authService.login(correo, contrasena);
    refrescar();
    return String(data.user.Rol || '').toLowerCase();
  }, [refrescar]);

  const registrar = useCallback(async (datos) => {
    await authService.register(datos);
    return login(datos.Correo, datos.Contrasena);
  }, [login]);

  const logout = useCallback(() => {
    authService.logout();
    refrescar();
  }, [refrescar]);

  const value = useMemo(
    () => ({ ...sesion, autenticado: !!sesion.token, login, registrar, logout }),
    [sesion, login, registrar, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
};