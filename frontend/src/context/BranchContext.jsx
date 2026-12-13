// src/context/BranchContext.jsx — sucursal elegida (retiro del pedido)
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { BRAND } from '../config/brandConfig';

const KEY = 'cafe_aroma_branch';
const BranchContext = createContext(null);

export function BranchProvider({ children }) {
  const [id, setId] = useState(() => {
    const guardada = localStorage.getItem(KEY);
    return BRAND.branches.some((b) => b.id === guardada) ? guardada : BRAND.branches[0].id;
  });
  const [selectorAbierto, setSelectorAbierto] = useState(false);

  const seleccionar = useCallback((nuevoId) => {
    setId(nuevoId);
    try { localStorage.setItem(KEY, nuevoId); } catch { /* ignorar */ }
    setSelectorAbierto(false);
  }, []);

  const value = useMemo(() => ({
    sucursal: BRAND.branches.find((b) => b.id === id) || BRAND.branches[0],
    seleccionar, selectorAbierto,
    abrirSelector: () => setSelectorAbierto(true),
    cerrarSelector: () => setSelectorAbierto(false),
  }), [id, seleccionar, selectorAbierto]);

  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>;
}

export const useBranch = () => {
  const ctx = useContext(BranchContext);
  if (!ctx) throw new Error('useBranch debe usarse dentro de <BranchProvider>');
  return ctx;
};