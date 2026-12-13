// src/context/CartContext.jsx — carrito global persistente en localStorage
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { BRAND } from '../config/brandConfig';

const STORAGE_KEY = 'cafe_aroma_cart_v1';
const CartContext = createContext(null);

const redondear = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const limitar = (cant, stock) =>
  Math.max(1, Math.min(BRAND.maxQtyPerLine, stock ?? Infinity, Math.floor(Number(cant) || 1)));

const cargarInicial = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((l) => l && Number.isFinite(Number(l.productoId)) && Number.isFinite(Number(l.precio)))
      .map((l) => ({
        ...l,
        productoId: Number(l.productoId),
        precio: Number(l.precio),
        stock: Number.isFinite(Number(l.stock)) ? Number(l.stock) : undefined,
        cantidad: limitar(l.cantidad, l.stock),
        notas: String(l.notas || '').slice(0, 255),
      }));
  } catch {
    return [];
  }
};

function reducer(lineas, a) {
  switch (a.type) {
    case 'agregar': {
      const { producto, cantidad, notas } = a;
      const existente = lineas.find((l) => l.productoId === producto.productoId && l.notas === notas);
      if (existente) {
        return lineas.map((l) => (l === existente ? { ...l, stock: producto.stock, cantidad: limitar(l.cantidad + cantidad, producto.stock) } : l));
      }
      const lineId = `${producto.productoId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      return [...lineas, { ...producto, lineId, cantidad: limitar(cantidad, producto.stock), notas }];
    }
    case 'cantidad':
      return lineas.map((l) => (l.lineId === a.lineId ? { ...l, cantidad: limitar(a.cantidad, l.stock) } : l));
    case 'notas':
      return lineas.map((l) => (l.lineId === a.lineId ? { ...l, notas: a.notas.slice(0, 255) } : l));
    case 'quitar':
      return lineas.filter((l) => l.lineId !== a.lineId);
    case 'vaciar':
      return [];
    default:
      return lineas;
  }
}

export function CartProvider({ children }) {
  const [lineas, dispatch] = useReducer(reducer, undefined, cargarInicial);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lineas)); } catch { /* cuota llena o modo privado */ }
  }, [lineas]);

  const agregar = useCallback((producto, cantidad = 1, notas = '') =>
    dispatch({ type: 'agregar', producto, cantidad, notas: notas.trim() }), []);
  const cambiarCantidad = useCallback((lineId, cantidad) => dispatch({ type: 'cantidad', lineId, cantidad }), []);
  const cambiarNotas = useCallback((lineId, notas) => dispatch({ type: 'notas', lineId, notas }), []);
  const quitar = useCallback((lineId) => dispatch({ type: 'quitar', lineId }), []);
  const vaciar = useCallback(() => dispatch({ type: 'vaciar' }), []);

  const value = useMemo(() => {
    const subtotal = redondear(lineas.reduce((s, l) => s + l.precio * l.cantidad, 0));
    const impuesto = redondear(subtotal * BRAND.taxRate);   // estimado: el backend recalcula el total real
    return {
      lineas, subtotal, impuesto, total: redondear(subtotal + impuesto),
      itemCount: lineas.reduce((s, l) => s + l.cantidad, 0),
      agregar, cambiarCantidad, cambiarNotas, quitar, vaciar,
    };
  }, [lineas, agregar, cambiarCantidad, cambiarNotas, quitar, vaciar]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>');
  return ctx;
};