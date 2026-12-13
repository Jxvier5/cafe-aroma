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
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center p-0 md:p-4" onClick={onClose}>
      <form onSubmit={enviar} onClick={(e) => e.stopPropagation()} className="bg-white w-full md:max-w-md rounded-t-3xl md:rounded-2xl p-5 space-y-4 max-h-[92dvh] overflow-y-auto animate-sheetUp">
        <h3 className="font-bold text-gray-800">➕ Nuevo miembro del equipo</h3>
        {error && <p className="p-2.5 bg-red-50 text-red-600 text-xs rounded-lg">⚠️ {error}</p>}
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
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between bg-white p-4 rounded-xl border border-gray-200">
        <input type="search" placeholder="Buscar por nombre o correo…" value={filtro} onChange={(e) => setFiltro(e.target.value)}
          className="h-10 px-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#4a3728] sm:w-72" />
        <Button onClick={() => setModal(true)} className="h-10">➕ Nuevo empleado</Button>
      </div>

      {error && <p className="p-3 bg-red-50 text-red-600 text-xs rounded-xl">⚠️ {error}</p>}
      {cargando && <p className="text-center text-sm text-gray-400 py-8">Cargando equipo…</p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {lista.map((u) => (
          <div key={u.id} className={`bg-white rounded-xl border p-4 flex items-center gap-3 ${u.Activo ? 'border-gray-200' : 'border-red-100 bg-red-50/30'}`}>
            <div className="w-11 h-11 rounded-full bg-[#5c4028] text-white flex items-center justify-center font-bold text-sm overflow-hidden shrink-0">
              {u.Foto_Perfil ? <img src={formatearUrlImagen(u.Foto_Perfil)} alt="" className="w-full h-full object-cover" /> : u.Nombre.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-sm text-gray-800 truncate">{u.Nombre} {esYo(u) && <span className="text-[10px] text-gray-400">(tú)</span>}</p>
              <p className="text-xs text-gray-400 truncate">{u.Correo}</p>
              <div className="flex gap-1.5 mt-1.5">
                <Badge variant={u.Rol === 'admin' ? 'warning' : u.Rol === 'trabajador' ? 'success' : 'default'}>{ETIQUETA_ROL[u.Rol] || u.Rol}</Badge>
                {!u.Activo && <Badge variant="danger">Desactivado</Badge>}
              </div>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <select
                value={u.Rol} onChange={(e) => actualizar(u.id, { Rol: e.target.value })} aria-label={`Rol de ${u.Nombre}`}
                className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white cursor-pointer"
              >
                <option value="cliente">Cliente</option>
                <option value="trabajador">Trabajador</option>
                <option value="admin">Admin</option>
              </select>
              <button onClick={() => actualizar(u.id, { Activo: !u.Activo })}
                className={`text-xs font-bold px-2 py-1.5 rounded-lg cursor-pointer ${u.Activo ? 'text-red-600 bg-red-50 hover:bg-red-100' : 'text-green-700 bg-green-50 hover:bg-green-100'}`}>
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