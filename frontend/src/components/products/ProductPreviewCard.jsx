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
    <div className="w-64 bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
      <div className="h-44 bg-gray-200 relative overflow-hidden">
        <img src={local || imagenProducto(foto)} alt="Vista previa" className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.src = BRAND.placeholderImage; }} />
        <span className="absolute top-2 right-2 bg-[#6F4E37]/80 backdrop-blur-sm text-white px-2 py-0.5 rounded text-xs font-mono">
          ${parseFloat(precio || 0).toFixed(2)}
        </span>
      </div>
      <div className="p-4 space-y-1">
        <Badge variant="warning">{categoria || 'Categoría'}</Badge>
        <h4 className="font-bold text-gray-800 text-base truncate">{nombre || 'Sin nombre'}</h4>
        <p className="text-xs text-gray-500 font-medium">Stock: <span className="font-bold text-gray-700">{cantidad || 0} uds</span></p>
      </div>
    </div>
  );
}