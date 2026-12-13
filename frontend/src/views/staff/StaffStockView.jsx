// src/views/staff/StaffStockView.jsx — control rápido de stock y disponibilidad del día
import { useEffect, useMemo, useState } from 'react';
import { productosService } from '../../services/productos';
import { BRAND } from '../../config/brandConfig';
import { imagenProducto } from '../../utils/imagenes';

export default function StaffStockView() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [ocupado, setOcupado] = useState(null);

  useEffect(() => {
    productosService.getAll().then(setProductos).catch((e) => setError(e.message)).finally(() => setCargando(false));
  }, []);

  const guardar = async (id, cambios) => {
    setOcupado(id);
    try {
      const actualizado = await productosService.updateStock(id, cambios);
      setProductos((lista) => lista.map((p) => (p.id === id ? actualizado : p)));
      setError('');
    } catch (e) { setError(e.message); }
    finally { setOcupado(null); }
  };

  const lista = useMemo(() => productos.filter((p) => p.Nombre.toLowerCase().includes(busqueda.toLowerCase())), [productos, busqueda]);
  const btn = 'w-10 h-10 rounded-full border border-gray-300 font-bold text-lg disabled:opacity-40 cursor-pointer active:scale-95';

  return (
    <div className="space-y-4">
      <input type="search" placeholder="Buscar producto…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
        className="w-full h-11 px-4 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#4a3728]" />
      {error && <p className="p-3 bg-red-50 text-red-600 text-xs rounded-xl">⚠️ {error}</p>}
      {cargando && <p className="text-center text-sm text-gray-400 py-10">Cargando productos…</p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {lista.map((p) => {
          const critico = p.Cantidad <= BRAND.lowStockThreshold;
          return (
            <div key={p.id} className="bg-white rounded-xl border border-gray-200 p-3 flex items-center gap-3">
              <img src={imagenProducto(p.Foto)} alt="" className="w-14 h-14 rounded-lg object-cover bg-gray-100 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-gray-800 truncate">{p.Nombre}</p>
                <p className="text-[11px] text-gray-400">{p.Categoria}</p>
                <button disabled={ocupado === p.id} onClick={() => guardar(p.id, { Disponible: !p.Disponible })}
                  className={`mt-1 text-[11px] font-bold px-2.5 py-1 rounded-full cursor-pointer ${p.Disponible ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
                  {p.Disponible ? '● Disponible' : '○ Agotado'}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className={btn} disabled={ocupado === p.id || p.Cantidad <= 0} onClick={() => guardar(p.id, { Cantidad: p.Cantidad - 1 })} aria-label="Restar stock">−</button>
                <span className={`w-8 text-center font-extrabold tabular-nums ${critico ? 'text-red-600' : 'text-gray-800'}`}>{p.Cantidad}</span>
                <button className={btn} disabled={ocupado === p.id} onClick={() => guardar(p.id, { Cantidad: p.Cantidad + 1 })} aria-label="Sumar stock">+</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}