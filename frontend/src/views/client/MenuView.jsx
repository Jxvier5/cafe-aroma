// src/views/client/MenuView.jsx
import { useEffect, useMemo, useState } from 'react';
import { productosService } from '../../services/productos';
import { useCart } from '../../context/CartContext';
import { normalizarProducto } from '../../utils/productos';
import ProductCard from '../../components/client/ProductCard';
import ProductSheet from '../../components/client/ProductSheet';
import Icon from '../../components/ui/Icon';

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
    setAviso(`${p.nombre} agregado`);
    setTimeout(() => setAviso(''), 1800);
  };

  return (
    <div className="space-y-6 py-1">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-cafe-ink">Nuestro Menú</h1>
          <p className="text-sm text-stone-500 mt-1">
            Explora nuestras especialidades artesanales.
            <span className="ml-2 text-xs font-medium text-cafe-oscuro bg-cafe-mist px-2 py-0.5 rounded-full tabular-nums">{filtrados.length}</span>
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <input
            type="search" placeholder="Buscar tu café o postre" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-cafe-sand text-sm bg-white placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15"
          />
          <span className="absolute left-3.5 top-3.5 text-stone-400 pointer-events-none"><Icon name="search" className="w-4 h-4" /></span>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-1" aria-label="Categorías">
        {categorias.map((c) => (
          <button
            key={c} onClick={() => setCategoria(c)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer ${categoria === c ? 'bg-cafe-brand border-cafe-brand text-white' : 'bg-white border-cafe-sand text-cafe-oscuro hover:border-stone-300'}`}
          >
            {c}
          </button>
        ))}
      </nav>

      <section>
        {cargando ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden bg-white border border-cafe-sand animate-pulse">
                <div className="aspect-[4/3] bg-cafe-mist" />
                <div className="p-3.5 space-y-2.5">
                  <div className="h-2.5 w-16 rounded-full bg-cafe-mist" />
                  <div className="h-3.5 w-3/4 rounded-full bg-cafe-mist" />
                  <div className="h-3.5 w-1/3 rounded-full bg-cafe-mist" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-8 text-center bg-red-50 rounded-xl border border-red-200 text-red-700 text-sm">{error}</div>
        ) : filtrados.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-xl border border-cafe-sand">
            <p className="font-semibold text-cafe-ink">No encontramos coincidencias.</p>
            <p className="text-sm text-stone-500 mt-1">Prueba otra categoría o término de búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
            {filtrados.map((p) => <ProductCard key={p.id} producto={p} onSelect={setSeleccionado} />)}
          </div>
        )}
      </section>

      {seleccionado && <ProductSheet key={seleccionado.id} producto={seleccionado} onClose={() => setSeleccionado(null)} onAgregar={handleAgregar} />}
      {aviso && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[70] bg-cafe-ink text-white text-sm font-medium pl-3.5 pr-5 py-2.5 rounded-full shadow-float animate-fadeIn flex items-center gap-2">
          <Icon name="check" className="w-4 h-4 text-cafe-accent" /> {aviso}
        </div>
      )}
    </div>
  );
}
