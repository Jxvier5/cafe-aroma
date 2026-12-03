// src/hooks/useAuth.js
import { useState, useEffect } from 'react';

export function useAuth() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [role, setRole] = useState(() => localStorage.getItem("user_role"));

  useEffect(() => {
    const syncAuth = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("user_role"));
    };

    window.addEventListener('storage', syncAuth);
    return () => window.removeEventListener('storage', syncAuth);
  }, []);

  const login = (nuevoRol) => {
    const tokenGuardado = localStorage.getItem("token");
    setToken(tokenGuardado);
    setRole(nuevoRol);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
  };

  const rolLimpio = role ? role.toLowerCase() : '';

  return {
    token,
    rolLimpio,
    login,
    logout
  };
}