// src/components/products/ProductCreateModal.jsx
import React from 'react';
import { useCreateProduct } from '../../hooks/useProductForm';
import ProductPreviewCard from './ProductPreviewCard';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

export default function ProductCreateModal({ mostrar, onClose, categoriasDisponibles = [], onProductoCreado }) {
  const {
    nuevoProducto, setNuevoProducto,
    crearNuevaCat, setCrearNuevaCat,
    nuevaCatTexto, setNuevaCatTexto,
    fotoArchivoNuevo, setFotoArchivoNuevo,
    cargando, 
    handleCreateSubmit
  } = useCreateProduct(onProductoCreado, onClose);

  if (!mostrar) return null;

  const categoriaActual = crearNuevaCat ? nuevaCatTexto : nuevoProducto.Categoria;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Preview */}
        <div className="bg-gray-50 p-6 flex flex-col justify-center items-center border-r border-gray-100">
          <span className="text-xs font-bold text-gray-400 mb-4 tracking-widest uppercase">Vista Previa</span>
          <ProductPreviewCard 
            nombre={nuevoProducto.Nombre} 
            precio={nuevoProducto.Precio}
            categoria={categoriaActual} 
            cantidad={nuevoProducto.Cantidad}
            foto={null} 
            fotoArchivo={fotoArchivoNuevo}
          />
        </div>

        {/* Formulario */}
        <div className="flex flex-col">
          <div className="bg-[#6F4E37] text-white p-5">
            <h3 className="text-lg font-bold">✨ Registrar Producto</h3>
          </div>
          
          <form onSubmit={handleCreateSubmit} className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <Input 
                label="Nombre" 
                required 
                disabled={cargando}
                value={nuevoProducto.Nombre} 
                onChange={e => setNuevoProducto({...nuevoProducto, Nombre: e.target.value})} 
              />
              
              <div className="grid grid-cols-2 gap-4">
                <Input 
                  label="Precio ($)" 
                  type="number" 
                  step="0.01" 
                  required 
                  disabled={cargando}
                  value={nuevoProducto.Precio} 
                  onChange={e => setNuevoProducto({...nuevoProducto, Precio: e.target.value})} 
                />
                <Input 
                  label="Stock Inicial" 
                  type="number" 
                  required 
                  disabled={cargando}
                  value={nuevoProducto.Cantidad} 
                  onChange={e => setNuevoProducto({...nuevoProducto, Cantidad: e.target.value})} 
                />
              </div>

              <div>
                {!crearNuevaCat ? (
                  <Select 
                    label="Categoría" 
                    disabled={cargando}
                    value={nuevoProducto.Categoria} 
                    onChange={e => e.target.value === 'NEW' ? setCrearNuevaCat(true) : setNuevoProducto({...nuevoProducto, Categoria: e.target.value})}
                  >
                    {categoriasDisponibles.map(c => <option key={c} value={c}>{c}</option>)}
                    <option value="NEW">➕ Crear nueva categoría...</option>
                  </Select>
                ) : (
                  <div className="flex items-end space-x-2">
                    <Input 
                      label="Nueva Categoría" 
                      placeholder="Nombre de la categoría" 
                      required 
                      disabled={cargando}
                      className="flex-1 border-amber-600" 
                      value={nuevaCatTexto} 
                      onChange={e => setNuevaCatTexto(e.target.value)} 
                    />
                    <Button 
                      variant="secondary" 
                      type="button" 
                      disabled={cargando}
                      onClick={() => setCrearNuevaCat(false)} 
                      className="py-2 px-2 text-xs font-bold h-[38px]"
                    >
                      Volver
                    </Button>
                  </div>
                )}
              </div>

              <Input 
                label="Imagen de Menú (.png, .jpg, .webp)" 
                type="file" 
                disabled={cargando}
                accept="image/png, image/jpeg, image/webp" 
                onChange={e => setFotoArchivoNuevo(e.target.files[0])} 
              />
            </div>

            <div className="flex space-x-3 pt-4 border-t border-gray-100">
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
                variant="primary" 
                type="submit" 
                disabled={cargando}
                className="flex-1 py-2 text-xs font-bold shadow-md"
              >
                {cargando ? 'Guardando...' : 'Guardar'}
              </Button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}