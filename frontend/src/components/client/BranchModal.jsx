// src/components/client/BranchModal.jsx
import { BRAND } from '../../config/brandConfig';
import { useBranch } from '../../context/BranchContext';
import Icon from '../ui/Icon';

export default function BranchModal() {
  const { sucursal, seleccionar, cerrarSelector } = useBranch();
  return (
    <div className="fixed inset-0 z-[60] bg-cafe-ink/60 flex items-end md:items-center justify-center animate-fadeIn" onClick={cerrarSelector}>
      <div
        className="bg-white w-full md:max-w-md rounded-t-2xl md:rounded-xl p-5 animate-sheetUp shadow-float"
        style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
        onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-cafe-ink">¿Dónde retiras tu pedido?</h2>
            <p className="text-sm text-stone-500 mt-1">Elige la sucursal. Pagas al recoger.</p>
          </div>
          <button onClick={cerrarSelector} aria-label="Cerrar" className="w-8 h-8 -mr-1.5 flex items-center justify-center rounded-lg text-stone-400 hover:text-cafe-ink hover:bg-cafe-mist cursor-pointer transition-colors">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-4 space-y-2.5">
          {BRAND.branches.map((b) => {
            const activa = b.id === sucursal.id;
            return (
              <button
                key={b.id} onClick={() => seleccionar(b.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex gap-3 ${activa ? 'border-cafe-brand bg-orange-50/60 ring-1 ring-cafe-brand' : 'border-cafe-sand bg-white hover:bg-cafe-crema'}`}
              >
                <span className={`mt-0.5 w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center ${activa ? 'border-cafe-brand' : 'border-stone-300'}`}>
                  {activa && <span className="w-2.5 h-2.5 rounded-full bg-cafe-brand" />}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-sm text-cafe-ink">{b.nombre}</span>
                  <span className="block text-sm text-stone-500 mt-0.5">{b.direccion}</span>
                  <span className="block text-xs text-stone-400 mt-1">{b.horario}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
