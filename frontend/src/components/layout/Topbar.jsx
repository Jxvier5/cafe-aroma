// src/components/layout/Topbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { playNotificationSound } from '../../utils/sound';

export default function Topbar({ titulo = 'Panel de Control', pedidos = [] }) {  
  const [nombreUsuario, setNombreUsuario] = useState(() => 
    localStorage.getItem("user_name") || ""
  );
  
  const [notificaciones, setNotificaciones] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [popoverAbierto, setPopoverAbierto] = useState(false);
  const prevIdsRef = useRef(null);

  useEffect(() => {
    const actualizarNombre = () => {
      const usuarioGuardado = localStorage.getItem("user_name");
      if (usuarioGuardado) setNombreUsuario(usuarioGuardado);
    };

    window.addEventListener('userUpdated', actualizarNombre);
    window.addEventListener('storage', actualizarNombre);

    return () => {
      window.removeEventListener('userUpdated', actualizarNombre);
      window.removeEventListener('storage', actualizarNombre);
    };
  }, []);

  useEffect(() => {
    if (!pedidos || pedidos.length === 0) return;

    setNotificaciones(prevNotifs => {
      return prevNotifs.filter(notif => {
        const pedidoActual = pedidos.find(p => p.id === notif.id);
        if (!pedidoActual) return false;
        
        const estado = (pedidoActual.Estado || '').toLowerCase();
        return estado !== 'entregado' && estado !== 'cancelado';
      });
    });

    if (prevIdsRef.current === null) {
      prevIdsRef.current = new Set(pedidos.map(p => p.id));
      return;
    }

    const nuevos = pedidos.filter(p => {
      const estado = (p.Estado || '').toLowerCase();
      const esActivo = estado !== 'entregado' && estado !== 'cancelado';
      return !prevIdsRef.current.has(p.id) && esActivo;
    });

    if (nuevos.length > 0) {
      nuevos.forEach(p => prevIdsRef.current.add(p.id));

      setNotificaciones(prev => [...nuevos, ...prev]);
      setUnreadCount(prev => prev + nuevos.length);

      playNotificationSound();
    }
  }, [pedidos]);

  const limpiarNotificaciones = () => {
    setUnreadCount(0);
    setNotificaciones([]);
    setPopoverAbierto(false);
  };

  const fechaActual = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <header className="h-16 md:h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 z-20 relative shrink-0">      <div>
        <h2 className="text-lg md:text-xl font-bold tracking-tight text-gray-800">{titulo}</h2>
        <p className="text-xs text-gray-400 font-medium capitalize mt-0.5">{fechaActual}</p>
      </div>
      
      <div className="flex items-center space-x-5">
        {/* CAMPANITA */}
        <div className="relative">
          <button
            onClick={() => {
              setPopoverAbierto(!popoverAbierto);
              if (unreadCount > 0) setUnreadCount(0);
            }}
            className="p-2.5 rounded-full hover:bg-amber-50 text-gray-600 hover:text-amber-900 transition-colors cursor-pointer relative focus:outline-none"
            title="Notificaciones de nuevos pedidos"
          >
            <span className="text-xl select-none">🔔</span>

            {/* BADGE CON CONTADOR ROJO */}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full animate-bounce shadow-xs border-2 border-white">
                +{unreadCount}
              </span>
            )}
          </button>

          {/* DROPDOWN DE NOTIFICACIONES */}
          {popoverAbierto && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setPopoverAbierto(false)} />
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-20 text-left">
                <div className="px-4 pb-2 border-b border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-xs text-gray-700 uppercase tracking-wider">Nuevos Pedidos</span>
                  {notificaciones.length > 0 && (
                    <button 
                      onClick={limpiarNotificaciones}
                      className="text-[11px] text-amber-800 hover:underline cursor-pointer font-semibold"
                    >
                      Marcar leídos
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
                  {notificaciones.length === 0 ? (
                    <div className="p-5 text-center text-xs text-gray-400 font-medium">
                      Sin notificaciones pendientes ☕
                    </div>
                  ) : (
                    notificaciones.map((n) => (
                      <div key={n.id} className="p-3 hover:bg-amber-50/50 transition-colors flex items-start gap-3">
                        <span className="text-base">🛍️</span>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-gray-800">
                            ¡Nuevo pedido recibido!
                          </p>
                          <p className="text-[11px] text-gray-500 font-mono">
                            {n.NumPedido || `N° 00${n.id}`} • ${parseFloat(n.PrecioTotal || n.total || 0).toFixed(2)}
                          </p>
                          <span className="text-[10px] text-amber-700 font-semibold bg-amber-100/60 px-1.5 py-0.5 rounded mt-1 inline-block">
                            {n.Cliente_Nombre || 'Cliente'}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
        <div className="h-6 w-px bg-gray-200"></div>
        <div className="text-right">
          <p className="text-sm font-semibold text-gray-700">{nombreUsuario}</p>
        </div>
      </div>
    </header>
  );
}