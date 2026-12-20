// src/components/ui/Pagination.jsx — paginador compartido (solo presentación)
import React from 'react';
import Icon from './Icon';

export default function Pagination({ page, totalPages, onChange, children }) {
  const btn = 'w-8 h-8 flex items-center justify-center rounded-lg border border-cafe-sand bg-white text-stone-600 hover:bg-cafe-mist disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors';
  return (
    <div className="px-4 sm:px-6 py-3.5 border-t border-cafe-sand flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-stone-500">
      <div>{children}</div>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label="Primera página" className={btn} onClick={() => onChange(1)} disabled={page === 1}><Icon name="chevronsLeft" className="w-4 h-4" /></button>
        <button type="button" aria-label="Página anterior" className={btn} onClick={() => onChange((p) => Math.max(p - 1, 1))} disabled={page === 1}><Icon name="chevronLeft" className="w-4 h-4" /></button>
        <span className="px-3 text-sm font-medium text-cafe-oscuro tabular-nums select-none">Pág. {page} de {totalPages}</span>
        <button type="button" aria-label="Página siguiente" className={btn} onClick={() => onChange((p) => Math.min(p + 1, totalPages))} disabled={page === totalPages}><Icon name="chevronRight" className="w-4 h-4" /></button>
        <button type="button" aria-label="Última página" className={btn} onClick={() => onChange(totalPages)} disabled={page === totalPages}><Icon name="chevronsRight" className="w-4 h-4" /></button>
      </div>
    </div>
  );
}
