// src/views/shared/NotFoundView.jsx
import { Link } from 'react-router-dom';

export default function NotFoundView() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-cafe-crema p-6 text-center">
      <p className="text-7xl font-semibold tracking-tight text-cafe-brand">404</p>
      <h1 className="text-2xl font-semibold tracking-tight text-cafe-ink mt-3">Página no encontrada</h1>
      <p className="text-sm text-stone-500 mt-1.5 max-w-xs">La ruta que buscas no existe o fue movida.</p>
      <Link to="/" className="mt-6 bg-cafe-brand hover:bg-cafe-deep transition-colors text-white px-6 py-3 rounded-full font-semibold text-sm">Volver al inicio</Link>
    </div>
  );
}
