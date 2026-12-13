// src/views/admin/ProductosView.jsx
import { useState } from 'react';
import ProductTable from '../../components/products/ProductTable';
import ProductFormModal from '../../components/products/ProductFormModal';

export default function ProductosView({ productos, categoriasDisponibles, onProductosActualizados }) {
  const [modal, setModal] = useState(null);   // null | { producto: obj | null }
  const [aviso, setAviso] = useState('');

  const alGuardar = async (avisoImagen) => {
    setModal(null);
    setAviso(avisoImagen || '');
    await onProductosActualizados();
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      {aviso && <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl">⚠️ {aviso}</div>}
      <ProductTable productos={productos} onNuevoProducto={() => setModal({ producto: null })} onEditar={(p) => setModal({ producto: p })} />
      {modal && (
        <ProductFormModal
          key={modal.producto?.id ?? 'nuevo'} producto={modal.producto}
          categoriasDisponibles={categoriasDisponibles} onClose={() => setModal(null)} onGuardado={alGuardar}
        />
      )}
    </div>
  );
}