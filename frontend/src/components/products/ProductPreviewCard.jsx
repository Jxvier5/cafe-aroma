// src/components/products/ProductPreviewCard.jsx
import React from 'react';
import Badge from '../ui/Badge';

export default function ProductPreviewCard({ nombre, precio, categoria, cantidad, foto, fotoArchivo }) {
  const srcImagen = fotoArchivo 
    ? URL.createObjectURL(fotoArchivo) 
    : (foto || "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=200");

  return (
    <div className="w-64 bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
      <div className="h-44 bg-gray-200 relative overflow-hidden">
        <img 
          src={srcImagen} 
          alt="Preview" 
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=200" }} 
        />
        <span className="absolute top-2 right-2 bg-[#6F4E37]/80 backdrop-blur-sm text-white px-2 py-0.5 rounded text-xs font-mono">
          ${parseFloat(precio || 0).toFixed(2)}
        </span>
      </div>
      <div className="p-4 space-y-1">
        <div>
          <Badge variant="warning">{categoria || 'Categoría'}</Badge>
        </div>
        <h4 className="font-bold text-gray-800 text-base truncate">{nombre || 'Sin nombre'}</h4>
        <p className="text-xs text-gray-500 font-medium">
          Stock: <span className="font-bold text-gray-700">{cantidad || 0} uds</span>
        </p>
      </div>
    </div>
  );
}