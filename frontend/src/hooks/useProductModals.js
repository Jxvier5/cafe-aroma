// src/hooks/useProductModals.js
import { useState } from 'react';

export function useProductModals() {
  const [mostrarCrear, setMostrarCrear] = useState(false);
  const [mostrarEditar, setMostrarEditar] = useState(false);
  const [productoAEditar, setProductoAEditar] = useState(null);

  const abrirCrear = () => setMostrarCrear(true);
  const cerrarCrear = () => setMostrarCrear(false);

  const abrirEditar = (producto) => {
    setProductoAEditar(producto);
    setMostrarEditar(true);
  };

  const cerrarEditar = () => {
    setMostrarEditar(false);
    setProductoAEditar(null);
  };

  return {
    modals: { mostrarCrear, mostrarEditar, productoAEditar },
    actions: { abrirCrear, cerrarCrear, abrirEditar, cerrarEditar }
  };
}