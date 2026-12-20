// src/views/staff/StaffStockView.jsx — control rápido de stock y disponibilidad del día
import { useEffect, useMemo, useState } from 'react';
import { productosService } from '../../services/productos';
import { BRAND } from '../../config/brandConfig';
import { imagenProducto } from '../../utils/imagenes';
import Icon from '../../components/ui/Icon';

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
  const btn = 'w-10 h-10 rounded-lg border border-cafe-sand bg-white text-cafe-oscuro flex items-center justify-center hover:bg-cafe-mist disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer active:scale-95 transition';

  return (
    <div className="space-y-4">
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-stone-400"><Icon name="search" className="w-4 h-4" /></span>
        <input type="search" placeholder="Buscar producto" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
          className="w-full h-11 pl-10 pr-4 text-sm bg-white border border-cafe-sand rounded-xl placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15" />
      </div>
      {error && <p className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">{error}</p>}
      {cargando && <p className="text-center text-sm text-stone-400 py-10">Cargando productos…</p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {lista.map((p) => {
          const critico = p.Cantidad <= BRAND.lowStockThreshold;
          return (
            <div key={p.id} className="bg-white rounded-xl border border-cafe-sand shadow-card p-3 flex items-center gap-3">
              <img src={imagenProducto(p.Foto)} alt="" className="w-14 h-14 rounded-lg object-cover bg-cafe-mist shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm text-cafe-ink truncate">{p.Nombre}</p>
                <p className="text-xs text-stone-500">{p.Categoria}</p>
                <button disabled={ocupado === p.id} onClick={() => guardar(p.id, { Disponible: !p.Disponible })}
                  className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full cursor-pointer ring-1 ring-inset disabled:opacity-50 transition-colors ${p.Disponible ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-cafe-mist text-stone-500 ring-cafe-sand'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${p.Disponible ? 'bg-emerald-500' : 'bg-stone-400'}`} />
                  {p.Disponible ? 'Disponible' : 'Agotado'}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className={btn} disabled={ocupado === p.id || p.Cantidad <= 0} onClick={() => guardar(p.id, { Cantidad: p.Cantidad - 1 })} aria-label="Restar stock"><Icon name="minus" className="w-4 h-4" /></button>
                <span className={`w-9 text-center font-semibold text-lg tabular-nums ${critico ? 'text-red-600' : 'text-cafe-ink'}`}>{p.Cantidad}</span>
                <button className={btn} disabled={ocupado === p.id} onClick={() => guardar(p.id, { Cantidad: p.Cantidad + 1 })} aria-label="Sumar stock"><Icon name="plus" className="w-4 h-4" /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
