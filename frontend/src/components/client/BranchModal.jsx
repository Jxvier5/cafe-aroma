// src/components/client/BranchModal.jsx
import { BRAND } from '../../config/brandConfig';
import { useBranch } from '../../context/BranchContext';

export default function BranchModal() {
  const { sucursal, seleccionar, cerrarSelector } = useBranch();
  return (
    <div className="fixed inset-0 z-[60] bg-black/50 flex items-end md:items-center justify-center" onClick={cerrarSelector}>
      <div
        className="bg-white w-full md:max-w-md rounded-t-3xl md:rounded-3xl p-5 animate-sheetUp"
        style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
        onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true"
      >
        <h2 className="font-black text-lg text-stone-900">¿Dónde retiras tu pedido?</h2>
        <div className="mt-4 space-y-2">
          {BRAND.branches.map((b) => (
            <button
              key={b.id} onClick={() => seleccionar(b.id)}
              className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${b.id === sucursal.id ? 'border-amber-900 bg-amber-50' : 'border-stone-200 hover:bg-stone-50'}`}
            >
              <p className="font-extrabold text-sm text-stone-900">📍 {b.nombre}</p>
              <p className="text-xs text-stone-500 mt-0.5">{b.direccion}</p>
              <p className="text-[11px] text-stone-400 mt-0.5">{b.horario}</p>
            </button>
          ))}
        </div>
        <button onClick={cerrarSelector} className="mt-4 w-full py-3 text-xs font-bold text-stone-500 cursor-pointer">Cerrar</button>
      </div>
    </div>
  );
}