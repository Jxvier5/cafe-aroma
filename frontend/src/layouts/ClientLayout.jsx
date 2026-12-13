// src/layouts/ClientLayout.jsx
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BRAND } from '../config/brandConfig';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useBranch } from '../context/BranchContext';
import { formatearDinero } from '../utils/formatters';
import { ROLES, rutaInicialPorRol } from '../utils/roles';
import BranchModal from '../components/client/BranchModal';

const linkDesktop = ({ isActive }) =>
  `hover:text-amber-800 transition ${isActive ? 'text-amber-900 underline underline-offset-4 decoration-2' : ''}`;

export default function ClientLayout() {
  const { autenticado, rol, nombre, logout } = useAuth();
  const { itemCount, total } = useCart();
  const { sucursal, abrirSelector, selectorAbierto } = useBranch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const esPersonal = rol === ROLES.ADMIN || rol === ROLES.TRABAJADOR;
  const ocultarResumen = pathname.startsWith('/carrito') || pathname.startsWith('/checkout');

  const tabs = [
    { to: '/', etiqueta: 'Inicio', icono: '🏠', end: true },
    { to: '/menu', etiqueta: 'Menú', icono: '☕' },
    { to: '/carrito', etiqueta: 'Carrito', icono: '🛒', badge: itemCount },
    { to: '/mis-pedidos', etiqueta: 'Pedidos', icono: '🧾' },
    { to: autenticado ? '/perfil' : '/login', etiqueta: autenticado ? 'Cuenta' : 'Ingresar', icono: '👤' },
  ];

  return (
    <div className="min-h-dvh bg-white text-stone-900 font-sans">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200 px-4 md:px-8 h-14 md:h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <img src={BRAND.logo} alt="" className="w-8 h-8 rounded-lg" />
            <span className="font-black text-lg md:text-xl tracking-wider text-amber-950 uppercase">{BRAND.name}</span>
          </Link>
          <nav className="hidden md:flex gap-6 font-extrabold text-xs tracking-widest text-stone-800 uppercase">
            <NavLink to="/" end className={linkDesktop}>Inicio</NavLink>
            <NavLink to="/menu" className={linkDesktop}>Menú</NavLink>
            <NavLink to="/mis-pedidos" className={linkDesktop}>Mis pedidos</NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Link to="/carrito" className="relative p-2 rounded-full hover:bg-stone-100" aria-label="Carrito">
            <span className="text-xl">🛒</span>
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-amber-900 text-white text-[10px] font-extrabold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          {autenticado ? (
            <>
              {esPersonal && (
                <Link to={rutaInicialPorRol(rol)} className="hidden sm:inline px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 font-bold text-xs">
                  Panel
                </Link>
              )}
              <Link to="/perfil" className="hidden md:inline text-xs font-bold text-stone-700 hover:text-amber-800">
                {nombre.split(' ')[0] || 'Mi cuenta'}
              </Link>
              <button
                onClick={() => { logout(); navigate('/', { replace: true }); }}
                className="hidden md:inline px-4 py-2 border border-stone-900 rounded-full font-bold text-xs uppercase hover:bg-stone-100 transition cursor-pointer"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/registro" className="hidden sm:inline text-xs font-bold text-stone-700 hover:text-amber-800">Crear cuenta</Link>
              <Link to="/login" className="px-4 py-2 border border-stone-900 rounded-full font-bold text-xs uppercase hover:bg-stone-100 transition">
                Iniciar sesión
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 md:px-6 py-4 pb-44 md:pb-28">
        <Outlet />
      </main>

      {/* Barra de sucursal / resumen del carrito */}
      <div className="fixed left-0 right-0 z-40 bg-amber-950 text-white px-4 md:px-8 py-2.5 flex items-center justify-between gap-3 shadow-2xl border-t border-amber-900 bottom-[calc(3.5rem_+_env(safe-area-inset-bottom))] md:bottom-0">
        <button onClick={abrirSelector} className="text-left min-w-0 cursor-pointer">
          <p className="text-[10px] font-bold text-amber-200 uppercase tracking-wider">Retiro en</p>
          <p className="text-xs font-extrabold truncate">📍 {sucursal.nombre}</p>
        </button>
        {itemCount > 0 && !ocultarResumen ? (
          <Link to="/carrito" className="shrink-0 bg-white text-amber-950 font-extrabold text-xs px-4 py-2 rounded-full hover:bg-amber-100 transition">
            Ver carrito · {itemCount} · {formatearDinero(total)}
          </Link>
        ) : (
          <button onClick={abrirSelector} className="shrink-0 bg-white/10 hover:bg-white/20 font-bold text-xs px-4 py-2 rounded-full transition cursor-pointer">
            Cambiar
          </button>
        )}
      </div>

      {/* Tab bar móvil (pulgar) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-stone-200 grid grid-cols-5"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {tabs.map((t) => (
          <NavLink
            key={t.to} to={t.to} end={t.end}
            className={({ isActive }) => `relative h-14 flex flex-col items-center justify-center text-[10px] font-bold ${isActive ? 'text-amber-900' : 'text-stone-500'}`}
          >
            <span className="text-xl leading-none">{t.icono}</span>
            {t.etiqueta}
            {t.badge > 0 && (
              <span className="absolute top-1.5 left-1/2 ml-2 min-w-4 h-4 px-1 rounded-full bg-amber-900 text-white text-[9px] font-extrabold flex items-center justify-center">
                {t.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {selectorAbierto && <BranchModal />}
    </div>
  );
}