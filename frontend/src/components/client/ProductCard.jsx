import { BRAND } from '../../config/brandConfig';
import { formatearDinero } from '../../utils/formatters';

export default function ProductCard({ producto, onSelect }) {
  const { nombre, descripcion, precio, imagen, disponible, categoria, stock } = producto;
  const quedaPoco = disponible && stock <= BRAND.lowStockThreshold;

  return (
    <article className={`bg-cafe-foam rounded-[1.35rem] overflow-hidden shadow-card border border-white flex flex-col ${disponible ? '' : 'opacity-75'}`}>
      <div className="relative aspect-[5/4] bg-cafe-sand">
        <img src={imagen} alt={nombre} loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-cafe-ink/40 to-transparent" />
        {disponible ? (
          quedaPoco ? (
            <span className="absolute top-2.5 left-2.5 bg-cafe-ink/85 text-cafe-accent text-[10px] font-bold px-2.5 py-1 rounded-full">Quedan {stock}</span>
          ) : (
            <span className="absolute top-2.5 left-2.5 bg-white/92 text-cafe-sage text-[10px] font-bold px-2.5 py-1 rounded-full">Disponible</span>
          )
        ) : (
          <span className="absolute top-2.5 left-2.5 bg-cafe-ink/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">Agotado</span>
        )}
        {disponible && (
          <button
            onClick={() => onSelect(producto)}
            className="absolute bottom-2.5 right-2.5 h-10 px-3 rounded-full bg-cafe-accent text-cafe-ink text-sm font-extrabold shadow-float active:scale-95 transition cursor-pointer"
            aria-label={`Agregar ${nombre}`}
          >
            <span className="md:hidden text-lg leading-none">+</span>
            <span className="hidden md:inline">+ Agregar</span>
          </button>
        )}
      </div>
      <div className="p-3.5 flex flex-col gap-1 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-cafe-brand">{categoria}</p>
        <h3 className="font-bold text-cafe-ink text-sm leading-snug line-clamp-2">{nombre}</h3>
        <p className="text-[11px] text-stone-500 leading-relaxed line-clamp-2">{descripcion}</p>
        <p className="mt-auto pt-2 font-extrabold text-cafe-dark text-base">{formatearDinero(precio)}</p>
      </div>
    </article>
  );
}
