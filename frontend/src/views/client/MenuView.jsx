// src/views/client/MenuView.jsx
import React, { useState, useEffect } from 'react';
import { productosService } from '../../services/productos';

export default function MenuView() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [busqueda, setBusqueda] = useState('');

  const categoriasMenu = [
    { id: 'todos', nombre: '✨ Todos los productos', icono: '☕' },
    { id: 'bebidas-calientes', nombre: 'Hot Coffees', icono: '🔥' },
    { id: 'bebidas-frias', nombre: 'Cold Refreshers', icono: '🧊' },
    { id: 'reposteria', nombre: 'Bakery & Dulces', icono: '🥐' },
    { id: 'combos', nombre: 'Combos Especiales', icono: '🏷️' },
  ];

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      setLoading(true);
      const res = await productosService.getAll();
      const lista = Array.isArray(res) 
        ? res 
        : Array.isArray(res?.data) 
          ? res.data 
          : Array.isArray(res?.productos) 
            ? res.productos 
            : [];
      setProductos(lista);
    } catch (error) {
      console.error("Error cargando el menú:", error);
    } finally {
      setLoading(false);
    }
  };

  const normalizarProducto = (prod) => ({
    id: prod.id || prod._id || prod.id_producto,
    nombre: prod.nombre || prod.nombre_producto || prod.titulo || prod.name || 'Café Especial',
    precio: prod.precio || prod.precio_unitario || prod.price || 0,
    descripcion: prod.descripcion || prod.detalles || 'Deliciosa preparación artesanal elaborada al momento.',
    categoria: (prod.categoria || prod.categoria_nombre || 'General').toLowerCase(),
    imagen: prod.imagen_url || prod.imagen || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=300'
  });

  const productosFiltrados = productos.map(normalizarProducto).filter((prod) => {
    const catFiltro = categoriaActiva.toLowerCase();
    const coincideCategoria =
      categoriaActiva === 'todos' ||
      prod.categoria === catFiltro ||
      prod.categoria.includes(catFiltro.replace('bebidas-', ''));

    const coincideBusqueda = prod.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    return coincideCategoria && coincideBusqueda;
  });

  return (
    <div className="flex flex-col lg:flex-row gap-10 py-6 pb-20">
      
      {/* SIDEBAR DE CATEGORÍAS MODERNO */}
      <aside className="w-full lg:w-72 flex-shrink-0 bg-stone-50/80 p-6 rounded-3xl border border-stone-200/80 h-fit sticky top-24">
        
        {/* Buscador */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Buscar tu café o postre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-800 bg-white shadow-sm"
          />
          <span className="absolute left-3.5 top-2.5 text-stone-400 text-xs">🔍</span>
        </div>

        <h2 className="text-xs font-black uppercase tracking-widest text-stone-400 mb-4 px-2">
          Categorías
        </h2>

        <nav className="flex flex-col gap-1.5">
          {categoriasMenu.map((cat) => {
            const estaActiva = categoriaActiva === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setCategoriaActiva(cat.id)}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 ${
                  estaActiva
                    ? 'bg-amber-950 text-white shadow-lg shadow-amber-950/20 font-extrabold translate-x-1'
                    : 'text-stone-700 hover:bg-stone-200/60 hover:text-stone-900'
                }`}
              >
                <span>{cat.nombre}</span>
                <span className="text-sm">{cat.icono}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* SECCIÓN DE PRODUCTOS */}
      <section className="flex-1">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-stone-900 tracking-tight">Nuestro Menú</h1>
            <p className="text-xs text-stone-500 mt-1">Explora nuestras especialidades artesanales.</p>
          </div>
          <span className="text-xs font-extrabold text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
            {productosFiltrados.length} Productos
          </span>
        </div>

        {loading ? (
          <div className="text-center py-24 text-stone-500 font-bold animate-pulse space-y-2">
            <div className="text-3xl">☕</div>
            <p className="text-xs">Preparando el menú de Café Aroma...</p>
          </div>
        ) : productosFiltrados.length === 0 ? (
          <div className="p-12 text-center bg-stone-50 rounded-3xl border border-stone-200 text-stone-500">
            <p className="text-base font-bold text-stone-800">No encontramos coincidencias.</p>
            <p className="text-xs text-stone-400 mt-1">Intenta seleccionar otra categoría o cambiar el término de búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {productosFiltrados.map((prod) => (
              <div
                key={prod.id}
                className="bg-white p-4 rounded-3xl border border-stone-200/80 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="flex items-start gap-4">
                  {/* Imagen Circular Estilo Starbucks con animación */}
                  <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 bg-stone-100 shadow-inner border-2 border-amber-900/10 group-hover:scale-105 group-hover:border-amber-800 transition duration-300">
                    <img
                      src={prod.imagen}
                      alt={prod.nombre}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-extrabold text-stone-900 text-sm leading-snug group-hover:text-amber-900 transition truncate">
                      {prod.nombre}
                    </h3>
                    <p className="text-[11px] text-stone-500 leading-relaxed line-clamp-2 mt-1">
                      {prod.descripcion}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className="font-black text-amber-950 text-base">
                    ${Number(prod.precio).toFixed(2)}
                  </span>
                  <button 
                    onClick={() => alert(`Agregado al carrito: ${prod.nombre}`)}
                    className="text-xs font-extrabold bg-amber-950 hover:bg-amber-800 text-white px-4 py-2 rounded-full shadow-md transition transform active:scale-95"
                  >
                    + Agregar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}