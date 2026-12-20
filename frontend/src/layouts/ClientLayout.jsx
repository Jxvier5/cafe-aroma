// src/layouts/ClientLayout.jsx
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BRAND } from '../config/brandConfig';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useBranch } from '../context/BranchContext';
import { formatearDinero } from '../utils/formatters';
import { ROLES, rutaInicialPorRol } from '../utils/roles';
import BranchModal from '../components/client/BranchModal';
import Icon from '../components/ui/Icon';

const linkDesktop = ({ isActive }) =>
  `h-full flex items-center px-1 border-b-2 text-sm font-medium transition-colors ${isActive ? 'border-cafe-brand text-cafe-ink' : 'border-transparent text-stone-500 hover:text-cafe-ink'}`;

const TAB_ICON = { inicio: 'home', menu: 'list', carrito: 'cart', pedidos: 'receipt', cuenta: 'user' };
function TabGlyph({ name }) {
  return <Icon name={TAB_ICON[name] || 'user'} className="w-[22px] h-[22px]" />;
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
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-cafe-sand px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-10 min-w-0 h-full">
          <Link to="/" className="flex items-center gap-2.5 min-w-0">
            <img src={BRAND.logo} alt="" className="w-9 h-9 rounded-lg shrink-0" />
            <span className="min-w-0 font-semibold text-lg tracking-tight text-cafe-ink truncate">{BRAND.name}</span>
          </Link>
          <nav className="hidden md:flex gap-7 h-full">
            <NavLink to="/" end className={linkDesktop}>Inicio</NavLink>
            <NavLink to="/menu" className={linkDesktop}>Menú</NavLink>
            <NavLink to="/mis-pedidos" className={linkDesktop}>Mis pedidos</NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Link to="/carrito" className="relative w-10 h-10 rounded-lg flex items-center justify-center text-cafe-oscuro hover:bg-cafe-mist transition-colors" aria-label="Carrito">
            <Icon name="cart" className="w-[22px] h-[22px]" />
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 min-w-[1.15rem] h-[1.15rem] px-1 rounded-full bg-cafe-brand text-white text-[10px] font-semibold flex items-center justify-center border-2 border-white">
                {itemCount}
              </span>
            )}
          </Link>
          {autenticado ? (
            <>
              {esPersonal && (
                <Link to={rutaInicialPorRol(rol)} className="hidden sm:inline px-3 py-1.5 rounded-lg border border-cafe-sand text-cafe-oscuro hover:bg-cafe-mist font-medium text-sm transition-colors">
                  Panel
                </Link>
              )}
              <Link to="/perfil" className="hidden md:flex items-center gap-2 text-sm font-medium text-cafe-oscuro hover:text-cafe-brand transition-colors">
                <Icon name="user" className="w-[18px] h-[18px]" />
                {nombre.split(' ')[0] || 'Mi cuenta'}
              </Link>
              <button
                onClick={() => { logout(); navigate('/', { replace: true }); }}
                className="hidden md:inline px-3.5 py-2 rounded-lg font-medium text-sm text-cafe-oscuro border border-cafe-sand hover:bg-cafe-mist transition-colors cursor-pointer"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/registro" className="hidden sm:inline text-sm font-medium text-cafe-oscuro hover:text-cafe-brand px-2 transition-colors">Crear cuenta</Link>
              <Link to="/login" className="px-4 py-2 rounded-lg font-semibold text-sm bg-cafe-brand text-white hover:bg-cafe-deep transition-colors">
                Iniciar sesión
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6 pb-40 md:pb-28">
        <Outlet />
      </main>

      <div className="fixed left-3 right-3 md:left-1/2 md:right-auto md:w-[34rem] md:-translate-x-1/2 z-40 bottom-[calc(4.6rem+env(safe-area-inset-bottom))] md:bottom-5">
        <div className="bg-cafe-ink text-white rounded-xl pl-4 pr-2.5 py-2.5 flex items-center justify-between gap-3 shadow-float">
          <button onClick={abrirSelector} className="flex items-center gap-3 text-left min-w-0 cursor-pointer">
            <Icon name="pin" className="w-5 h-5 text-cafe-accent shrink-0" />
            <span className="min-w-0">
              <span className="block text-xs text-white/55">Retiro en</span>
              <span className="block text-sm font-medium truncate">{sucursal.nombre}</span>
            </span>
          </button>
          {itemCount > 0 && !ocultarResumen ? (
            <Link to="/carrito" className="shrink-0 bg-cafe-brand hover:bg-cafe-deep text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors">
              Ver carrito · {itemCount} · {formatearDinero(total)}
            </Link>
          ) : (
            <button onClick={abrirSelector} className="shrink-0 bg-white/10 hover:bg-white/15 font-medium text-sm px-4 py-2.5 rounded-lg transition-colors cursor-pointer">
              Cambiar
            </button>
          )}
        </div>
      </div>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-cafe-sand grid grid-cols-5"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {tabs.map((t) => (
          <NavLink
            key={t.to} to={t.to} end={t.end}
            className={({ isActive }) => `relative h-[4.25rem] flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${isActive ? 'text-cafe-brand' : 'text-stone-500'}`}
          >
            <TabGlyph name={t.icon} />
            {t.etiqueta}
            {t.badge > 0 && (
              <span className="absolute top-2 left-1/2 ml-2 min-w-4 h-4 px-1 rounded-full bg-cafe-brand text-white text-[10px] font-semibold flex items-center justify-center">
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
