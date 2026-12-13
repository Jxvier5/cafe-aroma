// src/hooks/useDashboardData.js — datos del panel ADMIN 
import { useState, useEffect, useCallback, useMemo } from 'react';
import { pedidosService } from '../services/pedidos';
import { productosService } from '../services/productos';
import { BRAND } from '../config/brandConfig';
import { esActivo } from '../utils/estados';

const aLista = (d) => (Array.isArray(d) ? d : d?.data || []);

export function useDashboardData(token) {
  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [ventasHoy, setVentasHoy] = useState(0);
  const [cargando, setCargando] = useState(true);

  const cargarPedidos = useCallback(async () => {
    try {
      const [lista, ventas] = await Promise.all([pedidosService.getAll(), pedidosService.getVentasHoy()]);
      setPedidos(aLista(lista));
      setVentasHoy(Number(ventas?.ventas_hoy) || 0);
    } catch (e) {
      console.error('Error al cargar pedidos:', e.message);
    }
  }, []);

  const cargarProductos = useCallback(async () => {
    try {
      setProductos(aLista(await productosService.getAll({})));
    } catch (e) {
      console.error('Error al cargar productos:', e.message);
    }
  }, []);

  useEffect(() => {
    if (!token) { setCargando(false); return; }
    Promise.all([cargarPedidos(), cargarProductos()]).finally(() => setCargando(false));
  }, [token, cargarPedidos, cargarProductos]);

  // Refresco periódico (se pausa con la pestaña oculta)
  useEffect(() => {
    if (!token) return;
    const id = setInterval(() => { if (!document.hidden) cargarPedidos(); }, BRAND.pollIntervalMs);
    return () => clearInterval(id);
  }, [token, cargarPedidos]);

  const categoriasDisponibles = useMemo(
    () => [...new Set([...BRAND.defaultCategories, ...productos.map((p) => p.Categoria).filter(Boolean)])],
    [productos],
  );
  const bajoStock = useMemo(
    () => productos.filter((p) => (p.Cantidad ?? 0) <= BRAND.lowStockThreshold).length, [productos]);
  const ordenesActivas = useMemo(() => pedidos.filter((p) => esActivo(p.Estado)).length, [pedidos]);

  return {
    pedidos, productos, ventasHoy, bajoStock, ordenesActivas, categoriasDisponibles, cargando,
    recargarPedidos: cargarPedidos, recargarProductos: cargarProductos,
  };
}