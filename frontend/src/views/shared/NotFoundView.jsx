// src/views/shared/NotFoundView.jsx
import { Link } from 'react-router-dom';

export default function NotFoundView() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-cafe-crema p-6 text-center">
      <div className="w-20 h-20 rounded-3xl bg-cafe-dark text-cafe-accent flex items-center justify-center shadow-float">
        <span className="font-display text-3xl">404</span>
      </div>
      <h1 className="font-display text-3xl text-cafe-ink mt-5">Página no encontrada</h1>
      <p className="text-sm text-stone-500 mt-1">Esta taza está vacía. La ruta que buscas no existe.</p>
      <Link to="/" className="mt-6 bg-cafe-brand text-white px-7 py-3.5 rounded-full font-bold text-sm">Volver al inicio</Link>
    </div>
  );
}
