// src/views/admin/UsuariosView.jsx — gestión de equipo (solo admin)
import { useCallback, useEffect, useState } from 'react';
import { usuariosService } from '../../services/usuarios';
import { useAuth } from '../../context/AuthContext';
import { ETIQUETA_ROL } from '../../utils/roles';
import { esEmailValido, validarPassword } from '../../utils/validators';
import { formatearUrlImagen } from '../../utils/imagenes';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Icon from '../../components/ui/Icon';

function NuevoEmpleadoModal({ onClose, onCreado }) {
  const [f, setF] = useState({ Nombre: '', Correo: '', Contrasena: '', Rol: 'trabajador' });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const enviar = async (e) => {
    e.preventDefault();
    const err = (f.Nombre.trim().length < 2 && 'Escribe el nombre.') || (!esEmailValido(f.Correo.trim()) && 'Correo no válido.') || validarPassword(f.Contrasena);
    if (err) return setError(err);
    setCargando(true);
    try {
      await usuariosService.create({ ...f, Nombre: f.Nombre.trim(), Correo: f.Correo.trim() });
      onCreado();
    } catch (er) { setError(er.message); setCargando(false); }
  };

  return (
    <div className="fixed inset-0 z-50 bg-cafe-ink/55 flex items-end md:items-center justify-center p-0 md:p-4 animate-fadeIn" onClick={onClose}>
      <form onSubmit={enviar} onClick={(e) => e.stopPropagation()} className="bg-white w-full md:max-w-md rounded-t-2xl md:rounded-xl p-5 space-y-4 max-h-[92dvh] overflow-y-auto animate-sheetUp shadow-float">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-cafe-ink text-base">Nuevo miembro del equipo</h3>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="w-8 h-8 -mr-1.5 flex items-center justify-center rounded-lg text-stone-400 hover:text-cafe-ink hover:bg-cafe-mist cursor-pointer transition-colors">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        {error && <p className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">{error}</p>}
        <Input label="Nombre" value={f.Nombre} onChange={set('Nombre')} required disabled={cargando} />
        <Input label="Correo" type="email" value={f.Correo} onChange={set('Correo')} required disabled={cargando} />
        <Input label="Contraseña inicial" type="password" value={f.Contrasena} onChange={set('Contrasena')} required disabled={cargando} />
        <Select label="Rol" value={f.Rol} onChange={set('Rol')} disabled={cargando}>
          <option value="trabajador">Trabajador (barista / cajero)</option>
          <option value="admin">Administrador</option>
        </Select>
        <div className="flex gap-2 pt-2">
          <Button variant="secondary" onClick={onClose} className="flex-1" disabled={cargando}>Cancelar</Button>
          <Button type="submit" className="flex-1" disabled={cargando}>{cargando ? 'Creando…' : 'Crear'}</Button>
        </div>
      </form>
    </div>
  );
}

export default function UsuariosView() {
  const { nombre: miNombre } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [filtro, setFiltro] = useState('');

  const cargar = useCallback(async () => {
    try { setUsuarios(await usuariosService.getAll()); setError(''); }
    catch (e) { setError(e.message); }
    finally { setCargando(false); }
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  const actualizar = async (id, cambios) => {
    try { await usuariosService.update(id, cambios); await cargar(); }
    catch (e) { setError(e.message); }
  };

  const lista = usuarios.filter((u) => `${u.Nombre} ${u.Correo}`.toLowerCase().includes(filtro.toLowerCase()));
  const esYo = (u) => u.Nombre === miNombre && u.Rol === 'admin' && usuarios.filter((x) => x.Nombre === miNombre).length === 1;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between bg-white px-4 sm:px-6 py-4 rounded-xl border border-cafe-sand shadow-card">
        <div className="relative h-10 sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-stone-400"><Icon name="search" className="w-4 h-4" /></span>
          <input type="search" placeholder="Buscar por nombre o correo" value={filtro} onChange={(e) => setFiltro(e.target.value)}
            className="w-full h-full pl-9 pr-3 text-sm bg-white border border-cafe-sand rounded-lg placeholder:text-stone-400 focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15" />
        </div>
        <Button onClick={() => setModal(true)} className="h-10"><Icon name="plus" className="w-4 h-4" /> Nuevo empleado</Button>
      </div>

      {error && <p className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">{error}</p>}
      {cargando && <p className="text-center text-sm text-stone-400 py-8">Cargando equipo…</p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {lista.map((u) => (
          <div key={u.id} className={`rounded-xl border p-4 flex items-center gap-3.5 ${u.Activo ? 'bg-white border-cafe-sand shadow-card' : 'bg-cafe-mist border-cafe-sand'}`}>
            <div className="w-11 h-11 rounded-full bg-cafe-dark text-white flex items-center justify-center font-semibold text-sm overflow-hidden shrink-0">
              {u.Foto_Perfil ? <img src={formatearUrlImagen(u.Foto_Perfil)} alt="" className="w-full h-full object-cover" /> : u.Nombre.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm text-cafe-ink truncate">{u.Nombre} {esYo(u) && <span className="text-xs font-normal text-stone-400">(tú)</span>}</p>
              <p className="text-xs text-stone-500 truncate">{u.Correo}</p>
              <div className="flex gap-1.5 mt-2">
                <Badge variant={u.Rol === 'admin' ? 'warning' : u.Rol === 'trabajador' ? 'success' : 'default'}>{ETIQUETA_ROL[u.Rol] || u.Rol}</Badge>
                {!u.Activo && <Badge variant="danger">Desactivado</Badge>}
              </div>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <select
                value={u.Rol} onChange={(e) => actualizar(u.id, { Rol: e.target.value })} aria-label={`Rol de ${u.Nombre}`}
                className="text-sm border border-cafe-sand rounded-lg px-2 py-1.5 bg-white text-cafe-oscuro cursor-pointer focus:outline-none focus:border-cafe-brand"
              >
                <option value="cliente">Cliente</option>
                <option value="trabajador">Trabajador</option>
                <option value="admin">Admin</option>
              </select>
              <button onClick={() => actualizar(u.id, { Activo: !u.Activo })}
                className={`text-sm font-medium px-2 py-1.5 rounded-lg border cursor-pointer transition-colors ${u.Activo ? 'text-red-600 border-red-200 hover:bg-red-50' : 'text-emerald-700 border-emerald-200 hover:bg-emerald-50'}`}>
                {u.Activo ? 'Desactivar' : 'Reactivar'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {modal && <NuevoEmpleadoModal onClose={() => setModal(false)} onCreado={() => { setModal(false); cargar(); }} />}
    </div>
  );
}
