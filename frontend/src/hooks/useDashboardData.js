// src/hooks/useDashboardData.js
import { useState, useEffect, useCallback } from 'react';
import { pedidosService } from '../services/pedidos';
import { productosService } from '../services/productos';

const CATEGORIAS_BASE = ['Bebidas Calientes', 'Bebidas Frías', 'Postres', 'Panadería'];

export function useDashboardData(token) {
  const [vistaActual, setVistaActual] = useState('pedidos'); 
  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [ventasHoy, setVentasHoy] = useState(0); 
  const [bajoStock, setBajoStock] = useState(0); 
  const [categoriasDisponibles, setCategoriasDisponibles] = useState(CATEGORIAS_BASE);
  const [cargando, setCargando] = useState(true);

  const cargarVentasHoy = async () => {
    try {
      const datos = await pedidosService.getVentasHoy();
      setVentasHoy(datos?.ventas_hoy || 0);
    } catch (error) {
      console.error("Error al cargar ventas de hoy:", error);
    }
  };

  const cargarPedidos = useCallback(async () => {
    try {
      const datos = await pedidosService.getAll();
      const lista = Array.isArray(datos) ? datos : (datos?.data || []);
      const ordenados = [...lista].sort((a, b) => new Date(b.Fecha || b.fecha_hora || 0) - new Date(a.Fecha || a.fecha_hora || 0));
      setPedidos(ordenados);
      await cargarVentasHoy();
    } catch (error) {
      console.error("Error al cargar pedidos:", error);
    }
  }, []);

  const cargarProductosYStock = useCallback(async () => {
    try {
      const datosProductos = await productosService.getAll({});
      const lista = Array.isArray(datosProductos) ? datosProductos : (datosProductos?.data || []);
      setProductos(lista);
      
      const deBD = lista.map(p => p.Categoria).filter(Boolean);
      setCategoriasDisponibles([...new Set([...CATEGORIAS_BASE, ...deBD])]);

      const criticos = lista.filter(p => (p.Cantidad ?? p.cantidad ?? 0) <= 5);
      setBajoStock(criticos.length);
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  }, []);

  useEffect(() => {
    if (!token) {
      setCargando(false);
      return;
    }

    async function inicializarDashboard() {
      try {
        setCargando(true);
        await Promise.all([cargarPedidos(), cargarProductosYStock()]);
      } catch (error) {
        console.error("Error al cargar el dashboard:", error);
      } finally {
        setCargando(false);
      }
    }

    inicializarDashboard();
  }, [token, cargarPedidos, cargarProductosYStock]);

  useEffect(() => {
    if (!token) return;

    const interval = setInterval(() => {
      cargarPedidos();
    }, 6000);

    return () => clearInterval(interval);
  }, [token, cargarPedidos]);

  const ordenesActivas = pedidos.filter(p => !['entregado', 'cancelado'].includes(p.Estado?.toLowerCase())).length;

  return {
    vistaActual,
    setVistaActual,
    pedidos,
    productos,
    ventasHoy,
    bajoStock,
    categoriasDisponibles,
    ordenesActivas,
    cargando,
    recargarPedidos: cargarPedidos,
    recargarProductos: cargarProductosYStock
  };
}