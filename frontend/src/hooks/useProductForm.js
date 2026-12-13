// src/hooks/useProductForm.js
import { useState } from 'react';
import { productosService } from '../services/productos';

const inicial = (producto, categorias) => ({
  Nombre: producto?.Nombre || '',
  Descripcion: producto?.Descripcion || '',
  Precio: producto?.Precio ?? '',
  Cantidad: producto?.Cantidad ?? '',
  Categoria: producto?.Categoria || categorias[0] || '',
  Disponible: producto ? !!producto.Disponible : true,
});

export function useProductForm({ producto, categorias, onGuardado }) {
  const editando = !!producto;
  const [form, setForm] = useState(() => inicial(producto, categorias));
  const [archivo, setArchivo] = useState(null);
  const [crearCat, setCrearCat] = useState(false);
  const [nuevaCat, setNuevaCat] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const cambiar = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }));

  const guardar = async (e) => {
    e.preventDefault();
    setError('');
    const precio = parseFloat(form.Precio);
    const cantidad = parseInt(form.Cantidad, 10);
    const categoria = (crearCat ? nuevaCat : form.Categoria).trim();

    if (!form.Nombre.trim()) return setError('El nombre es obligatorio.');
    if (!(precio > 0)) return setError('El precio debe ser mayor a 0.');
    if (!Number.isInteger(cantidad) || cantidad < 0) return setError('El stock debe ser un número entero (0 o más).');
    if (!categoria) return setError('Indica una categoría.');

    const payload = {
      Nombre: form.Nombre.trim(), Descripcion: form.Descripcion.trim() || null,
      Precio: precio, Cantidad: cantidad, Categoria: categoria, Disponible: form.Disponible,
    };

    setCargando(true);
    try {
      const guardado = editando
        ? await productosService.update(producto.id, payload)
        : await productosService.create(payload);
      let aviso = null;
      if (archivo) {
        try { await productosService.uploadImage(guardado.id, archivo); }
        catch (err) { aviso = `El producto se guardó, pero la imagen falló: ${err.message}`; }
      }
      onGuardado(aviso);
    } catch (err) {
      setError(err.message);
      setCargando(false);
    }
  };

  const eliminar = async () => {
    if (!window.confirm('⚠️ ¿Eliminar este producto del menú? Esta acción no se puede deshacer.')) return;
    setCargando(true);
    try {
      await productosService.delete(producto.id);
      onGuardado(null);
    } catch (err) {
      setError(err.message);   // p. ej. 409: tiene pedidos asociados
      setCargando(false);
    }
  };

  return { editando, form, cambiar, archivo, setArchivo, crearCat, setCrearCat, nuevaCat, setNuevaCat, cargando, error, guardar, eliminar };
}