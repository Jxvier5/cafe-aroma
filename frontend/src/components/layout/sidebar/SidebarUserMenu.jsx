// src/components/layout/Sidebar/SidebarUserMenu.jsx
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect, useCallback } from 'react';
import { obtenerPerfil, formatearUrlImagen } from '../../../services/perfil';
import Icon from '../../ui/Icon';

export default function SidebarUserMenu({ perfilPath = '/perfil', onLogout }) {  
  const navigate = useNavigate();

  const [menuAbierto, setMenuAbierto] = useState(false);
  const [fotoUrl, setFotoUrl] = useState('');
  
  const [nombreUsuario, setNombreUsuario] = useState(() => 
    localStorage.getItem("user_name") || "Usuario"
  );
  
  const rolUsuario = localStorage.getItem("user_role") || "Personal";

  const iniciales = nombreUsuario
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const cargarFotoPerfil = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const data = await obtenerPerfil();
      const rawFoto = data.Foto_Perfil || data.foto_perfil || data.FotoUrl || data.foto_url || '';
      
      if (rawFoto) {
        setFotoUrl(formatearUrlImagen(rawFoto));
      }
    } catch (err) {
      console.error("Error al cargar la foto de perfil en el sidebar:", err);
    }
  }, []);

  useEffect(() => {
    const refrescarDatosUsuario = () => {
      const usuarioGuardado = localStorage.getItem("user_name");
      if (usuarioGuardado) {
        setNombreUsuario(usuarioGuardado);
      }
      cargarFotoPerfil();
    };

    cargarFotoPerfil();

    window.addEventListener('userUpdated', refrescarDatosUsuario);
    window.addEventListener('storage', refrescarDatosUsuario);

    return () => {
      window.removeEventListener('userUpdated', refrescarDatosUsuario);
      window.removeEventListener('storage', refrescarDatosUsuario);
    };
  }, [cargarFotoPerfil]);

  const ejecutarSalida = () => {
    if (onLogout) {
      onLogout();
    } else {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="p-4 border-t border-white/10 relative">
      {/* MENÚ DESPLEGABLE FLOTANTE */}
      {menuAbierto && (
        <div className="absolute bottom-[4.75rem] left-4 right-4 bg-white border border-cafe-sand rounded-xl shadow-float p-1.5 z-50">
          <button 
            onClick={() => {
              navigate(perfilPath);              
              setMenuAbierto(false);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-cafe-oscuro hover:bg-cafe-mist rounded-lg transition-colors text-left cursor-pointer"
          >
            <Icon name="user" className="w-4 h-4 text-stone-500" /> Ver perfil
          </button>
          
          <hr className="my-1 border-cafe-sand" />
          
          <button 
            onClick={ejecutarSalida}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left font-medium cursor-pointer"
          >
            <Icon name="logout" className="w-4 h-4" /> Cerrar sesión
          </button>
        </div>
      )}

      {/* TARJETA DE USUARIO INTERACTIVA */}
      <div 
        onClick={() => setMenuAbierto(!menuAbierto)}
        className={`p-2 rounded-lg flex items-center justify-between cursor-pointer transition-colors select-none ${
          menuAbierto ? 'bg-white/10' : 'hover:bg-white/5'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {/* AVATAR: FOTO O INICIALES */}
          <div className="w-9 h-9 rounded-full bg-cafe-brand text-white flex items-center justify-center font-semibold text-xs shrink-0 overflow-hidden">
            {fotoUrl ? (
              <img 
                src={fotoUrl} 
                alt={nombreUsuario} 
                className="w-full h-full object-cover"
              />
            ) : (
              <span>{iniciales}</span>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{nombreUsuario}</p>
            <p className="text-xs text-white/45 capitalize truncate">{rolUsuario}</p>
          </div>
        </div>

        <Icon name="chevronDown" className={`w-4 h-4 text-white/45 transition-transform duration-200 ${menuAbierto ? 'rotate-180' : ''}`} />
      </div>
    </div>
  );
}
