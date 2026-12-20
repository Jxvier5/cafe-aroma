import { BRAND } from '../../config/brandConfig';
import { formatearDinero } from '../../utils/formatters';
import Icon from '../ui/Icon';

export default function ProductCard({ producto, onSelect }) {
  const { nombre, descripcion, precio, imagen, disponible, categoria, stock } = producto;
  const quedaPoco = disponible && stock <= BRAND.lowStockThreshold;

  return (
    <article className="bg-white rounded-xl overflow-hidden border border-cafe-sand shadow-card flex flex-col">
      <div className="relative aspect-[4/3] bg-cafe-mist">
        <img src={imagen} alt={nombre} loading="lazy" className={`w-full h-full object-cover ${disponible ? '' : 'grayscale opacity-70'}`} />
        {!disponible && (
          <span className="absolute top-2.5 left-2.5 bg-cafe-ink/85 text-white text-xs font-medium px-2.5 py-1 rounded-full">Agotado</span>
        )}
        {quedaPoco && (
          <span className="absolute top-2.5 left-2.5 bg-white text-cafe-deep text-xs font-medium px-2.5 py-1 rounded-full shadow-card">Quedan {stock}</span>
        )}
      </div>
      <div className="p-3.5 flex flex-col gap-1 flex-1">
        <p className="text-xs text-cafe-brand font-medium">{categoria}</p>
        <h3 className="font-semibold text-cafe-ink text-[15px] leading-snug line-clamp-2">{nombre}</h3>
        <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">{descripcion}</p>
        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <p className="font-semibold text-cafe-ink text-base tabular-nums">{formatearDinero(precio)}</p>
          {disponible && (
            <button
              onClick={() => onSelect(producto)}
              className="h-9 px-3 rounded-lg bg-cafe-brand hover:bg-cafe-deep text-white text-sm font-semibold flex items-center gap-1.5 active:scale-95 transition cursor-pointer"
              aria-label={`Agregar ${nombre}`}
            >
              <Icon name="plus" className="w-4 h-4" />
              <span className="hidden sm:inline">Agregar</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
