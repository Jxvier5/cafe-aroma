// src/components/products/ProductPreviewCard.jsx
import { useEffect, useState } from 'react';
import Badge from '../ui/Badge';
import { BRAND } from '../../config/brandConfig';
import { imagenProducto } from '../../utils/imagenes';

export default function ProductPreviewCard({ nombre, precio, categoria, cantidad, foto, fotoArchivo }) {
  const [local, setLocal] = useState(null);
  useEffect(() => {
    if (!fotoArchivo) { setLocal(null); return; }
    const url = URL.createObjectURL(fotoArchivo);
    setLocal(url);
    return () => URL.revokeObjectURL(url);
  }, [fotoArchivo]);

  return (
    <div className="w-64 bg-white rounded-xl shadow-card overflow-hidden border border-cafe-sand">
      <div className="h-44 bg-cafe-mist relative overflow-hidden">
        <img src={local || imagenProducto(foto)} alt="Vista previa" className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.src = BRAND.placeholderImage; }} />
      </div>
      <div className="p-4 space-y-1.5">
        <Badge variant="primary">{categoria || 'Categoría'}</Badge>
        <h4 className="font-semibold text-cafe-ink text-base truncate">{nombre || 'Sin nombre'}</h4>
        <div className="flex items-center justify-between pt-0.5">
          <span className="font-semibold text-cafe-deep tabular-nums">${parseFloat(precio || 0).toFixed(2)}</span>
          <p className="text-xs text-stone-500">Stock: <span className="font-semibold text-cafe-oscuro">{cantidad || 0} uds</span></p>
        </div>
      </div>
    </div>
  );
}
