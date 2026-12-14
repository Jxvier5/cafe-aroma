// src/views/client/MenuView.jsx
import { useEffect, useMemo, useState } from 'react';
import { productosService } from '../../services/productos';
import { useCart } from '../../context/CartContext';
import { BRAND } from '../../config/brandConfig';
import { normalizarProducto } from '../../utils/productos';
import ProductCard from '../../components/client/ProductCard';
import ProductSheet from '../../components/client/ProductSheet';

export default function MenuView() {
  const { agregar } = useCart();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [seleccionado, setSeleccionado] = useState(null);
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    let activo = true;
    productosService.getAll()
      .then((r) => activo && setProductos((Array.isArray(r) ? r : []).map(normalizarProducto)))
      .catch((e) => activo && setError(e.message))
      .finally(() => activo && setCargando(false));
    return () => { activo = false; };
  }, []);

  const categorias = useMemo(() => ['Todos', ...new Set(productos.map((p) => p.categoria))], [productos]);
  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return productos.filter((p) => (categoria === 'Todos' || p.categoria === categoria) && (!q || p.nombre.toLowerCase().includes(q)));
  }, [productos, categoria, busqueda]);

  const handleAgregar = (p, cantidad, notas) => {
    agregar({ productoId: p.id, nombre: p.nombre, precio: p.precio, imagen: p.imagen, stock: p.stock }, cantidad, notas);
    setSeleccionado(null);
    setAviso(`✓ ${p.nombre} agregado`);
    setTimeout(() => setAviso(''), 1800);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 py-1">
      <aside className="lg:w-60 shrink-0 lg:sticky lg:top-20 lg:self-start space-y-3">
        <div className="relative">
          <input
            type="search" placeholder="Buscar tu café o postre..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-white text-sm shadow-card focus:outline-none focus:ring-2 focus:ring-cafe-brand/30 bg-cafe-foam"
          />
          <svg viewBox="0 0 24 24" className="absolute left-4 top-3.5 w-5 h-5 text-stone-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" /><path d="M16 16.5 20 20.5" strokeLinecap="round" />
          </svg>
        </div>
        <h2 className="hidden lg:block text-[11px] font-bold uppercase tracking-widest text-stone-400 px-1">Categorías</h2>
        <nav className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 pb-1">
          {categorias.map((c) => (
            <button
              key={c} onClick={() => setCategoria(c)}
              className={`shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition cursor-pointer ${categoria === c ? 'bg-cafe-dark text-white shadow-card' : 'bg-cafe-foam text-cafe-oscuro shadow-card lg:shadow-none hover:bg-cafe-sand/70'}`}
            >
              <span>{c === 'Todos' ? 'Todos' : c}</span>
              <span>{c === 'Todos' ? '✨' : BRAND.categoryIcons[c] || BRAND.defaultCategoryIcon}</span>
            </button>
          ))}
        </nav>
      </aside>

      <section className="flex-1 min-w-0">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h1 className="font-display text-3xl md:text-4xl text-cafe-ink">Nuestro Menú</h1>
            <p className="text-xs text-stone-500 mt-1">Explora nuestras especialidades artesanales.</p>
          </div>
          <span className="text-xs font-extrabold text-cafe-dark bg-cafe-sand px-3 py-1 rounded-full">{filtrados.length}</span>
        </div>

        {cargando ? (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-[1.35rem] overflow-hidden bg-cafe-foam shadow-card animate-pulse">
                <div className="aspect-[5/4] bg-cafe-sand" />
                <div className="p-3.5 space-y-2">
                  <div className="h-2 w-16 rounded-full bg-cafe-sand" />
                  <div className="h-3 w-3/4 rounded-full bg-cafe-sand" />
                  <div className="h-3 w-1/3 rounded-full bg-cafe-sand" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-8 text-center bg-red-50 rounded-3xl border border-red-100 text-red-700 text-sm">⚠️ {error}</div>
        ) : filtrados.length === 0 ? (
          <div className="p-10 text-center bg-cafe-foam rounded-3xl shadow-card">
            <p className="font-bold text-cafe-ink">No encontramos coincidencias.</p>
            <p className="text-xs text-stone-400 mt-1">Prueba otra categoría o término de búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4">
            {filtrados.map((p) => <ProductCard key={p.id} producto={p} onSelect={setSeleccionado} />)}
          </div>
        )}
      </section>

      {seleccionado && <ProductSheet key={seleccionado.id} producto={seleccionado} onClose={() => setSeleccionado(null)} onAgregar={handleAgregar} />}
      {aviso && <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[70] bg-cafe-ink text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-float animate-fadeIn">{aviso}</div>}
    </div>
  );
}
