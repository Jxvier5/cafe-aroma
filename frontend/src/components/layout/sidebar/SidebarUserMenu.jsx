// src/components/layout/Sidebar/SidebarUserMenu.jsx
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect, useCallback } from 'react';
import { obtenerPerfil, formatearUrlImagen } from '../../../services/perfil';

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
    <div className="p-4 border-t border-gray-100 relative">
      {/* MENÚ DESPLEGABLE FLOTANTE */}
      {menuAbierto && (
        <div className="absolute bottom-16 left-4 right-4 bg-white border border-gray-200 rounded-xl shadow-xl p-1.5 z-50 transition-all">
          <button 
            onClick={() => {
              navigate(perfilPath);              
              setMenuAbierto(false);
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-left cursor-pointer font-medium"
          >
            <span className="text-sm">👤</span> Ver Perfil
          </button>
          
          <hr className="my-1 border-gray-100" />
          
          <button 
            onClick={ejecutarSalida}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left font-bold cursor-pointer"
          >
            <span className="text-sm">🚪</span> Cerrar Sesión
          </button>
        </div>
      )}

      {/* TARJETA DE USUARIO INTERACTIVA */}
      <div 
        onClick={() => setMenuAbierto(!menuAbierto)}
        className={`p-2 rounded-xl flex items-center justify-between cursor-pointer transition-all select-none ${
          menuAbierto ? 'bg-gray-100' : 'bg-gray-50/50 hover:bg-gray-100/70'
        }`}
      >
        <div className="flex items-center space-x-2 min-w-0">
          {/* AVATAR: FOTO O INICIALES */}
          <div className="w-8 h-8 rounded-full bg-[#5c4028] text-white flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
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
            <p className="text-xs font-bold text-gray-700 truncate">{nombreUsuario}</p>
            <p className="text-[10px] text-gray-400 capitalize truncate">{rolUsuario}</p>
          </div>
        </div>

        <span className={`text-gray-400 text-[10px] font-bold transition-transform duration-200 ${menuAbierto ? 'rotate-180' : ''}`}>
          ▲
        </span>
      </div>
    </div>
  );
}