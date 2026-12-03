// src/hooks/useRecordFilters.js
import { useState, useEffect, useMemo } from "react";
import { parsePedido } from "../utils/formatters";

export function useRecordFilters(pedidosProp = [], itemsPerPage = 10) {
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('TODOS');
  const [fecha, setFecha] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const listaPedidos = useMemo(() => {
    if (Array.isArray(pedidosProp)) return pedidosProp;
    if (pedidosProp?.data && Array.isArray(pedidosProp.data)) return pedidosProp.data;
    return [];
  }, [pedidosProp]);

  useEffect(() => { 
    setCurrentPage(1); 
  }, [busqueda, filtroEstado, fecha]);

  const totalGanado = useMemo(() => {
    return listaPedidos
      .filter(p => (p.Estado || '').trim().toLowerCase() === 'entregado')
      .reduce((sum, p) => sum + (parseFloat(p.PrecioTotal || p.total) || 0), 0);
  }, [listaPedidos]);

  const historicosFiltrados = useMemo(() => {
    return listaPedidos.filter((pedido) => {
      const parsed = parsePedido(pedido);
      const estadoNorm = (parsed.estado || '').trim().toLowerCase();

      if (estadoNorm !== 'entregado' && estadoNorm !== 'cancelado') return false;

      const termino = busqueda.toLowerCase().trim();
      const coincideBusqueda = !termino || 
        parsed.codigo.toLowerCase().includes(termino) || 
        String(parsed.id).toLowerCase().includes(termino) || 
        parsed.cliente.toLowerCase().includes(termino);

      const coincideEstado = filtroEstado === 'TODOS' || estadoNorm === filtroEstado.toLowerCase();

      let coincideFecha = true;
      if (fecha && parsed.fecha) {
        const fechaPedidoStr = String(parsed.fecha).slice(0, 10);
        coincideFecha = fechaPedidoStr === fecha;
      }

      return coincideBusqueda && coincideEstado && coincideFecha;
    });
  }, [listaPedidos, busqueda, filtroEstado, fecha]);

  const historicosOrdenados = useMemo(() => {
    return [...historicosFiltrados].sort((a, b) => {
      const fechaA = a.Fecha || a.fecha ? new Date(a.Fecha || a.fecha).getTime() : 0;
      const fechaB = b.Fecha || b.fecha ? new Date(b.Fecha || b.fecha).getTime() : 0;
      return fechaA !== fechaB ? fechaB - fechaA : (b.id || 0) - (a.id || 0);
    });
  }, [historicosFiltrados]);

  const totalItems = historicosOrdenados.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const indexOfFirstItem = (currentPage - 1) * itemsPerPage;
  const currentItems = historicosOrdenados.slice(indexOfFirstItem, indexOfFirstItem + itemsPerPage);

  const limpiarFiltros = () => {
    setBusqueda('');
    setFiltroEstado('TODOS');
    setFecha('');
  };

  return {
    state: { 
      pedidoSeleccionado, 
      busqueda, 
      filtroEstado, 
      fecha, 
      currentPage, 
      totalPages, 
      totalItems, 
      totalGanado, 
      currentItems, 
      indexOfFirstItem 
    },
    actions: { 
      setPedidoSeleccionado, 
      setBusqueda, 
      setFiltroEstado, 
      setFecha, 
      setCurrentPage, 
      limpiarFiltros 
    }
  };
}