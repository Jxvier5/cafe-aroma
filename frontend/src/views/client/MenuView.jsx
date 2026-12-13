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
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-10 py-2">
      <aside className="lg:w-72 shrink-0 lg:bg-stone-50/80 lg:p-6 lg:rounded-3xl lg:border lg:border-stone-200/80 lg:h-fit lg:sticky lg:top-24 space-y-3 lg:space-y-5">
        <div className="relative">
          <input
            type="search" placeholder="Buscar tu café o postre..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-full border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800 bg-white"
          />
          <span className="absolute left-4 top-3 text-stone-400 text-sm">🔍</span>
        </div>
        <h2 className="hidden lg:block text-xs font-black uppercase tracking-widest text-stone-400 px-2">Categorías</h2>
        <nav className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
          {categorias.map((c) => (
            <button
              key={c} onClick={() => setCategoria(c)}
              className={`shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 lg:py-3 rounded-full lg:rounded-2xl text-xs font-bold transition cursor-pointer ${categoria === c ? 'bg-amber-950 text-white shadow-lg' : 'bg-stone-100 lg:bg-transparent text-stone-700 hover:bg-stone-200/60'}`}
            >
              <span>{c === 'Todos' ? '✨ Todos' : c}</span>
              <span>{c === 'Todos' ? '' : BRAND.categoryIcons[c] || BRAND.defaultCategoryIcon}</span>
            </button>
          ))}
        </nav>
      </aside>

      <section className="flex-1 min-w-0">
        <div className="flex items-end justify-between border-b border-stone-200 pb-3 mb-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-stone-900 tracking-tight">Nuestro Menú</h1>
            <p className="text-xs text-stone-500 mt-1">Explora nuestras especialidades artesanales.</p>
          </div>
          <span className="text-xs font-extrabold text-amber-900 bg-amber-100 px-3 py-1 rounded-full">{filtrados.length}</span>
        </div>

        {cargando ? (
          <div className="text-center py-20 text-stone-500 font-bold animate-pulse"><div className="text-4xl">☕</div><p className="text-xs mt-2">Preparando el menú…</p></div>
        ) : error ? (
          <div className="p-8 text-center bg-red-50 rounded-3xl border border-red-100 text-red-700 text-sm">⚠️ {error}</div>
        ) : filtrados.length === 0 ? (
          <div className="p-10 text-center bg-stone-50 rounded-3xl border border-stone-200">
            <p className="font-bold text-stone-800">No encontramos coincidencias.</p>
            <p className="text-xs text-stone-400 mt-1">Prueba otra categoría o término de búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {filtrados.map((p) => <ProductCard key={p.id} producto={p} onSelect={setSeleccionado} />)}
          </div>
        )}
      </section>

      {seleccionado && <ProductSheet key={seleccionado.id} producto={seleccionado} onClose={() => setSeleccionado(null)} onAgregar={handleAgregar} />}
      {aviso && <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[70] bg-stone-900 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-xl animate-fadeIn">{aviso}</div>}
    </div>
  );
}