// src/hooks/useProductForm.js
import { useState, useEffect } from 'react';
import { productosService } from '../services/productos';

export function useCreateProduct(onProductoCreado) {
  const [crearNuevaCat, setCrearNuevaCat] = useState(false);
  const [nuevaCatTexto, setNuevaCatTexto] = useState('');
  const [fotoArchivoNuevo, setFotoArchivoNuevo] = useState(null);
  const [nuevoProducto, setNuevoProducto] = useState({
    Nombre: '', Precio: '', Categoria: 'Bebidas Calientes', Disponible: true, Cantidad: ''
  });

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const categoriaFinal = crearNuevaCat ? nuevaCatTexto : nuevoProducto.Categoria;
      const payload = {
        Nombre: nuevoProducto.Nombre,
        Precio: parseFloat(nuevoProducto.Precio),
        Categoria: categoriaFinal,
        Disponible: nuevoProducto.Disponible,
        Cantidad: parseInt(nuevoProducto.Cantidad),
        Foto: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=200"
      };

      const productoCreado = await productosService.create(payload);

      if (fotoArchivoNuevo && productoCreado.id) {
        await productosService.uploadImage(productoCreado.id, fotoArchivoNuevo);
      }

      setCrearNuevaCat(false);
      setNuevaCatTexto('');
      setFotoArchivoNuevo(null);
      setNuevoProducto({ Nombre: '', Precio: '', Categoria: 'Bebidas Calientes', Disponible: true, Cantidad: '' });

      onProductoCreado();
      alert("¡Producto e imagen registrados con éxito!");
    } catch (error) {
      alert("Error al guardar producto o procesar la imagen.");
    }
  };

  return {
    nuevoProducto,
    setNuevoProducto,
    crearNuevaCat,
    setCrearNuevaCat,
    nuevaCatTexto,
    setNuevaCatTexto,
    fotoArchivoNuevo,
    setFotoArchivoNuevo,
    handleCreateSubmit
  };
}

export function useEditProduct(producto, onProductoActualizado) {
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [fotoArchivoEditar, setFotoArchivoEditar] = useState(null);

  useEffect(() => {
    if (producto) {
      setProductoAEditar({ ...producto });
      setFotoArchivoEditar(null);
    }
  }, [producto]);

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        Nombre: productoAEditar.Nombre,
        Precio: parseFloat(productoAEditar.Precio),
        Categoria: productoAEditar.Categoria,
        Disponible: productoAEditar.Disponible,
        Cantidad: parseInt(productoAEditar.Cantidad),
        Foto: productoAEditar.Foto
      };

      await productosService.update(productoAEditar.id, payload);

      if (fotoArchivoEditar && productoAEditar.id) {
        await productosService.uploadImage(productoAEditar.id, fotoArchivoEditar);
      }

      if (onProductoActualizado) {
        await onProductoActualizado();
      }

      alert("¡Producto modificado correctamente!");
    } catch (error) {
      alert("Hubo un problema al actualizar el producto.");
    }
  };

  const handleDelete = async () => {
    const seguro = window.confirm("⚠️ ¿Estás completamente seguro de eliminar este producto?");
    if (!seguro) return;

    try {
      await productosService.delete(productoAEditar.id);
      onProductoActualizado();
      alert("Producto removido con éxito.");
    } catch (error) {
      alert("Error al eliminar el producto.");
    }
  };

  return {
    productoAEditar,
    setProductoAEditar,
    fotoArchivoEditar,
    setFotoArchivoEditar,
    handleUpdateSubmit,
    handleDelete
  };
}