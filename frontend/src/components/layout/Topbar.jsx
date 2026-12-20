// src/components/layout/Topbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { playNotificationSound } from '../../utils/sound';
import Icon from '../ui/Icon';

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
    <header className="h-16 md:h-[4.5rem] bg-white border-b border-cafe-sand flex items-center justify-between px-4 md:px-8 z-20 relative shrink-0">
      <div className="min-w-0">
        <h2 className="text-lg md:text-xl font-semibold tracking-tight text-cafe-ink truncate">{titulo}</h2>
        <p className="text-xs text-stone-400 capitalize mt-0.5 truncate">{fechaActual}</p>
      </div>
      
      <div className="flex items-center gap-4">
        {/* CAMPANITA */}
        <div className="relative">
          <button
            onClick={() => {
              setPopoverAbierto(!popoverAbierto);
              if (unreadCount > 0) setUnreadCount(0);
            }}
            className="w-10 h-10 rounded-lg hover:bg-cafe-mist text-stone-600 transition-colors cursor-pointer relative flex items-center justify-center"
            title="Notificaciones de nuevos pedidos"
            aria-label="Notificaciones de nuevos pedidos"
          >
            <Icon name="bell" className="w-5 h-5" />

            {/* BADGE CON CONTADOR */}
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[1.15rem] h-[1.15rem] px-1 bg-cafe-brand text-white text-[10px] font-semibold rounded-full flex items-center justify-center border-2 border-white">
                +{unreadCount}
              </span>
            )}
          </button>

          {/* DROPDOWN DE NOTIFICACIONES */}
          {popoverAbierto && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setPopoverAbierto(false)} />
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-xl shadow-float border border-cafe-sand z-20 text-left overflow-hidden">
                <div className="px-4 py-3 border-b border-cafe-sand flex justify-between items-center">
                  <span className="font-semibold text-sm text-cafe-ink">Nuevos pedidos</span>
                  {notificaciones.length > 0 && (
                    <button 
                      onClick={limpiarNotificaciones}
                      className="text-xs text-cafe-brand hover:underline cursor-pointer font-medium"
                    >
                      Marcar leídos
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto divide-y divide-cafe-sand/70">
                  {notificaciones.length === 0 ? (
                    <div className="p-6 text-center text-sm text-stone-400">
                      Sin notificaciones pendientes
                    </div>
                  ) : (
                    notificaciones.map((n) => (
                      <div key={n.id} className="p-3.5 hover:bg-cafe-crema transition-colors flex items-start gap-3">
                        <span className="w-8 h-8 rounded-lg bg-orange-50 text-cafe-brand flex items-center justify-center shrink-0">
                          <Icon name="bag" className="w-4 h-4" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-cafe-ink">
                            Nuevo pedido recibido
                          </p>
                          <p className="text-xs text-stone-500 mt-0.5">
                            <span className="font-mono">{n.NumPedido || `N° 00${n.id}`}</span> · ${parseFloat(n.PrecioTotal || n.total || 0).toFixed(2)}
                          </p>
                          <p className="text-xs text-stone-400 mt-0.5 truncate">{n.Cliente_Nombre || 'Cliente'}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
        <div className="h-6 w-px bg-cafe-sand hidden sm:block"></div>
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-cafe-ink">{nombreUsuario}</p>
        </div>
      </div>
    </header>
  );
}
