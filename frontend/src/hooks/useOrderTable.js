// src/hooks/useOrderTable.js
import { useState, useMemo } from 'react';
import { pedidosService } from '../services/pedidos';

export function useOrderTable(pedidos, onPedidoActualizado) {
  const [busqueda, setBusqueda] = useState('');
  const [estadoSeleccionado, setEstadoSeleccionado] = useState('Activos');
  const [paginaActual, setPaginaActual] = useState(1);
  const [menuAbierto, setMenuAbierto] = useState(null);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [modalTipo, setModalTipo] = useState(null); 
  const [nuevoEstado, setNuevoEstado] = useState('');
  const [guardandoEstado, setGuardandoEstado] = useState(false);

  const ELEMENTOS_POR_PAGINA = 10;

  const pedidosFiltrados = useMemo(() => {
    return pedidos.filter((pedido) => {
      const termino = busqueda.toLowerCase().trim();
      const numPedido = (pedido.NumPedido || '').toLowerCase();
      const idUnico = String(pedido.id).toLowerCase();
      const clienteNombre = (pedido.Cliente_Nombre || '').toLowerCase();

      const coincideTexto =
        !termino ||
        numPedido.includes(termino) ||
        idUnico.includes(termino) ||
        clienteNombre.includes(termino);

      const estadoPedido = (pedido.Estado || 'Pendiente').toLowerCase();
      let coincideEstado = false;

      if (estadoSeleccionado === 'Activos') {
        coincideEstado = estadoPedido !== 'entregado' && estadoPedido !== 'cancelado';
      } else if (estadoSeleccionado === 'Todos') {
        coincideEstado = true;
      } else {
        coincideEstado = estadoPedido === estadoSeleccionado.toLowerCase();
      }

      return coincideTexto && coincideEstado;
    });
  }, [pedidos, busqueda, estadoSeleccionado]);

  const pedidosOrdenados = useMemo(() => {
    return [...pedidosFiltrados].sort((a, b) => {
      const fechaA = a.Fecha ? new Date(a.Fecha).getTime() : 0;
      const fechaB = b.Fecha ? new Date(b.Fecha).getTime() : 0;
      if (fechaA !== fechaB) return fechaB - fechaA;
      return b.id - a.id;
    });
  }, [pedidosFiltrados]);

  const totalPaginas = Math.ceil(pedidosOrdenados.length / ELEMENTOS_POR_PAGINA) || 1;
  const paginaValida = Math.min(paginaActual, totalPaginas);
  const indiceInicial = (paginaValida - 1) * ELEMENTOS_POR_PAGINA;
  const indiceFinal = indiceInicial + ELEMENTOS_POR_PAGINA;
  const pedidosPaginados = pedidosOrdenados.slice(indiceInicial, indiceFinal);

  const abrirModal = (tipo, pedido) => {
    setPedidoSeleccionado(pedido);
    if (tipo === 'estado') setNuevoEstado(pedido.Estado || 'Pendiente');
    setModalTipo(tipo);
    setMenuAbierto(null);
  };

  const cerrarModal = () => {
    setModalTipo(null);
    setPedidoSeleccionado(null);
  };

  const handleActualizarEstado = async () => {
    if (!pedidoSeleccionado) return;
    if (nuevoEstado === pedidoSeleccionado.Estado) { cerrarModal(); return; }
    setGuardandoEstado(true);
    try {
      await pedidosService.updateEstado(pedidoSeleccionado.id, nuevoEstado);
      if (onPedidoActualizado) onPedidoActualizado();
      cerrarModal();
    } catch (error) {
      alert(error.message || 'No se pudo actualizar el estado en el servidor.');
    } finally {
      setGuardandoEstado(false);
    }
  };

  return {
    state: {
      busqueda,
      estadoSeleccionado,
      paginaValida,
      totalPaginas,
      indiceInicial,
      indiceFinal,
      totalItems: pedidosFiltrados.length,
      pedidosPaginados,
      menuAbierto,
      pedidoSeleccionado,
      modalTipo,
      nuevoEstado,
      guardandoEstado,
    },
    actions: {
      setBusqueda: (val) => { setBusqueda(val); setPaginaActual(1); },
      setEstadoSeleccionado: (val) => { setEstadoSeleccionado(val); setPaginaActual(1); },
      setPaginaActual,
      setMenuAbierto,
      setNuevoEstado,
      abrirModal,
      cerrarModal,
      handleActualizarEstado,
    },
  };
}