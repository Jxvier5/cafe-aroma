// src/components/products/ProductEditModal.jsx
import React from 'react';
import { useEditProduct } from '../../hooks/useProductForm';
import ProductPreviewCard from './ProductPreviewCard';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

export default function ProductEditModal({ mostrar, onClose, producto, categoriasDisponibles = [], onProductoActualizado }) {
  const {
    productoAEditar, setProductoAEditar,
    fotoArchivoEditar, setFotoArchivoEditar,
    cargando,
    handleUpdateSubmit, handleDelete
  } = useEditProduct(producto, onProductoActualizado, onClose);

  if (!mostrar || !productoAEditar) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Preview */}
        <div className="bg-gray-50 p-6 flex flex-col justify-center items-center border-r border-gray-100">
          <span className="text-xs font-bold text-gray-400 mb-4 tracking-widest uppercase">Vista Previa</span>
          <ProductPreviewCard 
            nombre={productoAEditar.Nombre} 
            precio={productoAEditar.Precio}
            categoria={productoAEditar.Categoria} 
            cantidad={productoAEditar.Cantidad}
            foto={productoAEditar.Foto} 
            fotoArchivo={fotoArchivoEditar}
          />
        </div>

        {/* Formulario */}
        <div className="flex flex-col">
          <div className="bg-amber-700 text-white p-4">
            <h3 className="text-base font-bold">✏️ Editar Propiedades</h3>
          </div>
          
          <form onSubmit={handleUpdateSubmit} className="p-6 space-y-3 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <Input 
                label="Nombre" 
                required 
                disabled={cargando}
                value={productoAEditar.Nombre || ''} 
                onChange={e => setProductoAEditar({...productoAEditar, Nombre: e.target.value})} 
              />
              
              <div className="grid grid-cols-2 gap-3">
                <Input 
                  label="Precio ($)" 
                  type="number" 
                  step="0.01" 
                  required 
                  disabled={cargando}
                  value={productoAEditar.Precio || ''} 
                  onChange={e => setProductoAEditar({...productoAEditar, Precio: e.target.value})} 
                />
                <Input 
                  label="Stock Físico" 
                  type="number" 
                  required 
                  disabled={cargando}
                  value={productoAEditar.Cantidad ?? ''} 
                  onChange={e => setProductoAEditar({...productoAEditar, Cantidad: e.target.value})} 
                />
              </div>

              <Select 
                label="Categoría" 
                disabled={cargando}
                value={productoAEditar.Categoria || ''} 
                onChange={e => setProductoAEditar({...productoAEditar, Categoria: e.target.value})}
              >
                {categoriasDisponibles.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
              
              <Input 
                label="Reemplazar Foto (.png, .jpg, .webp)" 
                type="file" 
                disabled={cargando}
                accept="image/png, image/jpeg, image/webp" 
                onChange={e => setFotoArchivoEditar(e.target.files[0])} 
              />
              
              <div className="flex items-center space-x-2 pt-1">
                <input 
                  type="checkbox" 
                  id="edit-disponible" 
                  disabled={cargando}
                  className="w-4 h-4 text-[#6F4E37] border-gray-300 rounded" 
                  checked={!!productoAEditar.Disponible} 
                  onChange={e => setProductoAEditar({...productoAEditar, Disponible: e.target.checked})} 
                />
                <label htmlFor="edit-disponible" className="text-xs font-semibold text-gray-600 select-none">
                  Producto habilitado para la venta
                </label>
              </div>
            </div>

            <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
              <div className="flex space-x-2">
                <Button 
                  variant="secondary" 
                  type="button" 
                  disabled={cargando}
                  onClick={onClose} 
                  className="flex-1 py-2 text-xs font-bold"
                >
                  Cancelar
                </Button>
                <Button 
                  variant="amber" 
                  type="submit" 
                  disabled={cargando}
                  className="flex-1 py-2 text-xs font-bold"
                >
                  {cargando ? 'Guardando...' : 'Actualizar Datos'}
                </Button>
              </div>
              <Button 
                variant="dangerOutline" 
                type="button" 
                disabled={cargando}
                onClick={handleDelete} 
                className="w-full py-2 text-xs font-bold"
              >
                🗑️ Eliminar Producto del Menú
              </Button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}