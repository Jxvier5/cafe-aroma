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
  `px-3.5 py-1.5 rounded-full text-sm font-semibold transition ${isActive ? 'bg-cafe-dark text-white' : 'text-cafe-oscuro/75 hover:bg-cafe-sand/80'}`;

function TabGlyph({ name }) {
  const props = { viewBox: '0 0 24 24', className: 'w-[22px] h-[22px]', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'inicio') return <svg {...props}><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" /></svg>;
  if (name === 'menu') return <svg {...props}><path d="M5 8h14M5 12h14M5 16h9" /><path d="M8 4.5c.4 1.2-.6 1.6 0 3M12 4.5c.4 1.2-.6 1.6 0 3" /></svg>;
  if (name === 'carrito') return <svg {...props}><path d="M5 7h15l-1.4 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.5L5.2 4.8H3" /><circle cx="9" cy="20" r="1.2" fill="currentColor" stroke="none" /><circle cx="17" cy="20" r="1.2" fill="currentColor" stroke="none" /></svg>;
  if (name === 'pedidos') return <svg {...props}><path d="M7 3.5h10a1 1 0 0 1 1 1V20l-2.2-1.4L13.5 20l-2.3-1.4L9 20l-2.2-1.4L4.5 20V4.5a1 1 0 0 1 1-1z" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></svg>;
  return <svg {...props}><circle cx="12" cy="8" r="3.2" /><path d="M5.5 19.2a6.5 6.5 0 0 1 13 0" /></svg>;
}

export default function ClientLayout() {
  const { autenticado, rol, nombre, logout } = useAuth();
  const { itemCount, total } = useCart();
  const { sucursal, abrirSelector, selectorAbierto } = useBranch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const esPersonal = rol === ROLES.ADMIN || rol === ROLES.TRABAJADOR;
  const ocultarResumen = pathname.startsWith('/carrito') || pathname.startsWith('/checkout');

  const tabs = [
    { to: '/', etiqueta: 'Inicio', icon: 'inicio', end: true },
    { to: '/menu', etiqueta: 'Menú', icon: 'menu' },
    { to: '/carrito', etiqueta: 'Carrito', icon: 'carrito', badge: itemCount },
    { to: '/mis-pedidos', etiqueta: 'Pedidos', icon: 'pedidos' },
    { to: autenticado ? '/perfil' : '/login', etiqueta: autenticado ? 'Cuenta' : 'Ingresar', icon: 'cuenta' },
  ];

  return (
    <div className="min-h-dvh bg-cafe-crema text-cafe-oscuro font-sans">
      <header className="sticky top-0 z-50 bg-cafe-crema/90 backdrop-blur-md border-b border-cafe-sand/80 px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6 min-w-0">
          <Link to="/" className="flex items-center gap-2.5 min-w-0">
            <img src={BRAND.logo} alt="" className="w-9 h-9 rounded-2xl shadow-card shrink-0" />
            <span className="min-w-0">
              <span className="block font-display font-bold text-lg leading-none text-cafe-dark truncate">{BRAND.name}</span>
              <span className="hidden sm:block text-[10px] font-semibold tracking-wide text-cafe-brand mt-0.5">{BRAND.slogan}</span>
            </span>
          </Link>
          <nav className="hidden md:flex gap-1">
            <NavLink to="/" end className={linkDesktop}>Inicio</NavLink>
            <NavLink to="/menu" className={linkDesktop}>Menú</NavLink>
            <NavLink to="/mis-pedidos" className={linkDesktop}>Mis pedidos</NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Link to="/carrito" className="relative w-10 h-10 rounded-full bg-white border border-cafe-sand flex items-center justify-center text-cafe-dark hover:bg-cafe-sand/60 transition" aria-label="Carrito">
            <TabGlyph name="carrito" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-cafe-brand text-white text-[10px] font-extrabold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          {autenticado ? (
            <>
              {esPersonal && (
                <Link to={rutaInicialPorRol(rol)} className="hidden sm:inline px-3 py-1.5 rounded-full bg-cafe-sand text-cafe-dark font-bold text-xs">
                  Panel
                </Link>
              )}
              <Link to="/perfil" className="hidden md:inline text-sm font-semibold text-cafe-oscuro hover:text-cafe-brand">
                {nombre.split(' ')[0] || 'Mi cuenta'}
              </Link>
              <button
                onClick={() => { logout(); navigate('/', { replace: true }); }}
                className="hidden md:inline px-4 py-2 rounded-full font-semibold text-xs text-cafe-dark border border-cafe-sand bg-white hover:bg-cafe-sand/70 transition cursor-pointer"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/registro" className="hidden sm:inline text-sm font-semibold text-cafe-oscuro/80 hover:text-cafe-brand">Crear cuenta</Link>
              <Link to="/login" className="px-4 py-2 rounded-full font-bold text-xs bg-cafe-dark text-white hover:bg-cafe-ink transition">
                Iniciar sesión
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-4 pb-40 md:pb-28">
        <Outlet />
      </main>

      <div className="fixed left-3 right-3 md:left-1/2 md:right-auto md:w-[34rem] md:-translate-x-1/2 z-40 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] md:bottom-5">
        <div className="bg-cafe-ink text-white rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-float">
          <button onClick={abrirSelector} className="text-left min-w-0 cursor-pointer">
            <p className="text-[10px] font-semibold text-cafe-accent uppercase tracking-wider">Retiro en</p>
            <p className="text-sm font-bold truncate">{sucursal.nombre}</p>
          </button>
          {itemCount > 0 && !ocultarResumen ? (
            <Link to="/carrito" className="shrink-0 bg-cafe-accent text-cafe-ink font-extrabold text-xs px-4 py-2.5 rounded-full hover:bg-white transition">
              Ver carrito · {itemCount} · {formatearDinero(total)}
            </Link>
          ) : (
            <button onClick={abrirSelector} className="shrink-0 bg-white/10 hover:bg-white/20 font-bold text-xs px-4 py-2.5 rounded-full transition cursor-pointer">
              Cambiar
            </button>
          )}
        </div>
      </div>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-cafe-foam/95 backdrop-blur border-t border-cafe-sand grid grid-cols-5"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {tabs.map((t) => (
          <NavLink
            key={t.to} to={t.to} end={t.end}
            className={({ isActive }) => `relative h-[4.25rem] flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${isActive ? 'text-cafe-brand' : 'text-stone-400'}`}
          >
            {({ isActive }) => (
              <>
                <span className={`w-10 h-7 rounded-full flex items-center justify-center ${isActive ? 'bg-cafe-sand text-cafe-dark' : ''}`}>
                  <TabGlyph name={t.icon} />
                </span>
                {t.etiqueta}
                {t.badge > 0 && (
                  <span className="absolute top-1.5 left-1/2 ml-2 min-w-4 h-4 px-1 rounded-full bg-cafe-brand text-white text-[9px] font-extrabold flex items-center justify-center">
                    {t.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {selectorAbierto && <BranchModal />}
    </div>
  );
}
