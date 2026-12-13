// src/components/products/ProductFormModal.jsx
import { useProductForm } from '../../hooks/useProductForm';
import ProductPreviewCard from './ProductPreviewCard';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

export default function ProductFormModal({ producto, categoriasDisponibles = [], onClose, onGuardado }) {
  const h = useProductForm({ producto, categorias: categoriasDisponibles, onGuardado });
  const categoriaActual = h.crearCat ? h.nuevaCat : h.form.Categoria;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end md:items-center justify-center z-50 md:p-4" onClick={onClose}>
      <div className="bg-white rounded-t-3xl md:rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[94dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="hidden md:flex bg-gray-50 p-6 flex-col justify-center items-center border-r border-gray-100">
          <span className="text-xs font-bold text-gray-400 mb-4 tracking-widest uppercase">Vista Previa</span>
          <ProductPreviewCard nombre={h.form.Nombre} precio={h.form.Precio} categoria={categoriaActual}
            cantidad={h.form.Cantidad} foto={producto?.Foto} fotoArchivo={h.archivo} />
        </div>

        <div className="flex flex-col">
          <div className={`${h.editando ? 'bg-amber-700' : 'bg-[#6F4E37]'} text-white p-4`}>
            <h3 className="text-base font-bold">{h.editando ? '✏️ Editar producto' : '✨ Registrar producto'}</h3>
          </div>
          <form onSubmit={h.guardar} className="p-5 space-y-3">
            {h.error && <p className="p-2.5 bg-red-50 border border-red-100 text-red-600 text-xs rounded-lg">⚠️ {h.error}</p>}
            <Input label="Nombre" required disabled={h.cargando} maxLength={100} value={h.form.Nombre} onChange={(e) => h.cambiar('Nombre', e.target.value)} />
            <Input label="Descripción (opcional)" disabled={h.cargando} maxLength={255} value={h.form.Descripcion} onChange={(e) => h.cambiar('Descripcion', e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Precio ($)" type="number" step="0.01" min="0.01" required disabled={h.cargando} value={h.form.Precio} onChange={(e) => h.cambiar('Precio', e.target.value)} />
              <Input label="Stock" type="number" min="0" step="1" required disabled={h.cargando} value={h.form.Cantidad} onChange={(e) => h.cambiar('Cantidad', e.target.value)} />
            </div>

            {!h.crearCat ? (
              <Select label="Categoría" disabled={h.cargando} value={h.form.Categoria}
                onChange={(e) => (e.target.value === 'NEW' ? h.setCrearCat(true) : h.cambiar('Categoria', e.target.value))}>
                {categoriasDisponibles.map((c) => <option key={c} value={c}>{c}</option>)}
                <option value="NEW">➕ Crear nueva categoría...</option>
              </Select>
            ) : (
              <div className="flex items-end gap-2">
                <Input label="Nueva categoría" required disabled={h.cargando} maxLength={50} className="border-amber-600" value={h.nuevaCat} onChange={(e) => h.setNuevaCat(e.target.value)} />
                <Button variant="secondary" disabled={h.cargando} onClick={() => h.setCrearCat(false)} className="h-[38px] px-3 text-xs font-bold">Volver</Button>
              </div>
            )}

            <Input label="Imagen (cualquier formato: png, jpg, webp, gif…)" type="file" accept="image/*" disabled={h.cargando} onChange={(e) => h.setArchivo(e.target.files[0] || null)} />

            <label className="flex items-center gap-2 pt-1 text-xs font-semibold text-gray-600 select-none">
              <input type="checkbox" disabled={h.cargando} className="w-4 h-4" checked={h.form.Disponible} onChange={(e) => h.cambiar('Disponible', e.target.checked)} />
              Producto habilitado para la venta
            </label>

            <div className="flex flex-col gap-2 pt-3 border-t border-gray-100">
              <div className="flex gap-2">
                <Button variant="secondary" disabled={h.cargando} onClick={onClose} className="flex-1 py-2.5 text-xs font-bold">Cancelar</Button>
                <Button variant={h.editando ? 'amber' : 'primary'} type="submit" disabled={h.cargando} className="flex-1 py-2.5 text-xs font-bold">
                  {h.cargando ? 'Guardando...' : h.editando ? 'Actualizar' : 'Guardar'}
                </Button>
              </div>
              {h.editando && (
                <Button variant="dangerOutline" disabled={h.cargando} onClick={h.eliminar} className="w-full py-2.5 text-xs font-bold">🗑️ Eliminar producto</Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}