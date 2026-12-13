// src/utils/productos.js
import { BRAND } from '../config/brandConfig';
import { imagenProducto } from './imagenes';

export const normalizarProducto = (p) => ({
  id: p.id,
  nombre: p.Nombre,
  descripcion: p.Descripcion || BRAND.defaultProductDescription,
  precio: Number(p.Precio) || 0,
  categoria: p.Categoria || 'General',
  stock: p.Cantidad ?? 0,
  disponible: !!p.Disponible && (p.Cantidad ?? 0) > 0,
  imagen: imagenProducto(p.Foto),
});