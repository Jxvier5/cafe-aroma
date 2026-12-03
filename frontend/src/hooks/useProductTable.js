// src/hooks/useProductTable.js
import { useState, useMemo } from 'react';

export function useProductTable(productos = [], itemsPorPagina = 10) {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');
  const [soloBajoStock, setSoloBajoStock] = useState(false);
  const [paginaActual, setPaginaActual] = useState(1);

  const categoriasUnicas = useMemo(() => {
    return [...new Set(productos.map((p) => p.Categoria).filter(Boolean))];
  }, [productos]);

  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const cumpleBusqueda = p.Nombre?.toLowerCase().includes(busqueda.toLowerCase());
      const cumpleCategoria = categoria === '' || p.Categoria === categoria;
      const stock = p.Cantidad ?? p.cantidad ?? 0;
      const cumpleBajoStock = !soloBajoStock || stock <= 5;

      return cumpleBusqueda && cumpleCategoria && cumpleBajoStock;
    });
  }, [productos, busqueda, categoria, soloBajoStock]);

  const totalItems = productosFiltrados.length;
  const totalPaginas = Math.ceil(totalItems / itemsPorPagina) || 1;
  
  const paginaValida = Math.max(1, Math.min(paginaActual, totalPaginas));

  const indiceInicial = totalItems === 0 ? 0 : (paginaValida - 1) * itemsPorPagina;
  const indiceFinal = Math.min(indiceInicial + itemsPorPagina, totalItems);

  const productosPaginados = useMemo(() => {
    if (totalItems === 0) return [];
    return productosFiltrados.slice(indiceInicial, indiceFinal);
  }, [productosFiltrados, indiceInicial, indiceFinal, totalItems]);

  return {
    state: {
      busqueda,
      categoria,
      soloBajoStock,
      paginaActual: paginaValida,
      categoriasUnicas,
      productosPaginados,
      totalItems,
      totalPaginas,
      indiceInicial,
      indiceFinal,
    },
    actions: {
      setBusqueda: (valor) => {
        setBusqueda(valor);
        setPaginaActual(1);
      },
      setCategoria: (valor) => {
        setCategoria(valor);
        setPaginaActual(1);
      },
      setSoloBajoStock: (valor) => {
        setSoloBajoStock(valor);
        setPaginaActual(1);
      },
      setPaginaActual,
    },
  };
}