// src/views/shared/NotFoundView.jsx
import { Link } from 'react-router-dom';

export default function NotFoundView() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-cafe-crema p-6 text-center">
      <div className="text-6xl">☕</div>
      <h1 className="text-2xl font-extrabold text-stone-900 mt-4">Página no encontrada</h1>
      <p className="text-sm text-stone-500 mt-1">Esta taza está vacía. La ruta que buscas no existe.</p>
      <Link to="/" className="mt-6 bg-amber-950 text-white px-7 py-3 rounded-full font-bold text-xs uppercase tracking-wider">Volver al inicio</Link>
    </div>
  );
}