// src/hooks/useOrderQueue.js — cola en tiempo real para el personal (trabajador)
import { useState, useEffect, useCallback } from 'react';
import { pedidosService } from '../services/pedidos';
import { BRAND } from '../config/brandConfig';

export function useOrderQueue() {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [avanzandoId, setAvanzandoId] = useState(null);

  const cargar = useCallback(async () => {
    try {
      const lista = await pedidosService.getAll({ activos: true });
      // el más antiguo primero: es el que hay que preparar antes
      setPedidos([...(Array.isArray(lista) ? lista : [])].sort((a, b) => new Date(a.Fecha) - new Date(b.Fecha)));
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
    const id = setInterval(() => { if (!document.hidden) cargar(); }, BRAND.pollIntervalMs);
    return () => clearInterval(id);
  }, [cargar]);

  const cambiarEstado = async (id, estado) => {
    setAvanzandoId(id);
    try {
      await pedidosService.updateEstado(id, estado);
      await cargar();
    } catch (e) {
      setError(e.message);
    } finally {
      setAvanzandoId(null);
    }
  };

  return { pedidos, cargando, error, avanzandoId, cambiarEstado, recargar: cargar };
}