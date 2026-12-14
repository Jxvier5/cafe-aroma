// src/components/client/BranchModal.jsx
import { BRAND } from '../../config/brandConfig';
import { useBranch } from '../../context/BranchContext';

export default function BranchModal() {
  const { sucursal, seleccionar, cerrarSelector } = useBranch();
  return (
    <div className="fixed inset-0 z-[60] bg-cafe-ink/55 backdrop-blur-[2px] flex items-end md:items-center justify-center" onClick={cerrarSelector}>
      <div
        className="bg-cafe-foam w-full md:max-w-md rounded-t-[1.75rem] md:rounded-[1.75rem] p-5 animate-sheetUp shadow-float"
        style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
        onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true"
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-cafe-sand md:hidden" />
        <h2 className="font-display text-2xl text-cafe-ink">¿Dónde retiras tu pedido?</h2>
        <p className="text-xs text-stone-500 mt-1">Elige la sucursal. Pagas al recoger.</p>
        <div className="mt-4 space-y-2.5">
          {BRAND.branches.map((b) => {
            const activa = b.id === sucursal.id;
            return (
              <button
                key={b.id} onClick={() => seleccionar(b.id)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition cursor-pointer flex gap-3 ${activa ? 'border-cafe-brand bg-orange-50' : 'border-transparent bg-white hover:bg-cafe-crema'}`}
              >
                <span className={`mt-0.5 w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center ${activa ? 'border-cafe-brand' : 'border-cafe-sand'}`}>
                  {activa && <span className="w-2.5 h-2.5 rounded-full bg-cafe-brand" />}
                </span>
                <span className="min-w-0">
                  <p className="font-extrabold text-sm text-cafe-ink">{b.nombre}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{b.direccion}</p>
                  <p className="text-[11px] text-stone-400 mt-0.5">{b.horario}</p>
                </span>
              </button>
            );
          })}
        </div>
        <button onClick={cerrarSelector} className="mt-4 w-full py-3 text-xs font-bold text-stone-500 cursor-pointer">Cerrar</button>
      </div>
    </div>
  );
}
