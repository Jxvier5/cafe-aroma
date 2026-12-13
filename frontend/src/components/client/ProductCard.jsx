// src/components/client/ProductCard.jsx
import { formatearDinero } from '../../utils/formatters';

export default function ProductCard({ producto, onSelect }) {
  const { nombre, descripcion, precio, imagen, disponible } = producto;
  return (
    <article className={`bg-white p-4 rounded-3xl border border-stone-200/80 shadow-sm flex flex-col justify-between group transition ${disponible ? 'hover:shadow-xl hover:border-amber-200' : 'opacity-60'}`}>
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 bg-stone-100 border-2 border-amber-900/10 group-hover:border-amber-800 transition">
          <img src={imagen} alt={nombre} loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-extrabold text-stone-900 text-sm leading-snug">{nombre}</h3>
          <p className="text-[11px] text-stone-500 leading-relaxed line-clamp-2 mt-1">{descripcion}</p>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
        <span className="font-black text-amber-950 text-base">{formatearDinero(precio)}</span>
        {disponible ? (
          <button onClick={() => onSelect(producto)} className="text-xs font-extrabold bg-amber-950 hover:bg-amber-800 text-white px-4 py-2.5 rounded-full shadow-md transition active:scale-95 cursor-pointer">
            + Agregar
          </button>
        ) : (
          <span className="text-[11px] font-bold text-stone-500 bg-stone-100 px-3 py-1.5 rounded-full">Agotado</span>
        )}
      </div>
    </article>
  );
}