// src/layouts/PanelShell.jsx 
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/sidebar/Sidebar';
import Topbar from '../components/layout/Topbar';
import Icon from '../components/ui/Icon';
import { useAuth } from '../context/AuthContext';

export default function PanelShell({ links, perfilPath, pedidos, outletContext }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const actual = links.find((l) => (l.end ? pathname === l.to : pathname.startsWith(l.to)));
  const titulo = pathname.endsWith('/perfil') ? 'Mi Perfil' : actual?.etiqueta || 'Panel de Control';
  const salir = () => { logout(); navigate('/login', { replace: true }); };

  const tab = ({ isActive }) =>
    `flex-1 h-14 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${isActive ? 'text-cafe-brand' : 'text-stone-500'}`;

  return (
    <div className="flex h-dvh bg-cafe-crema overflow-hidden">
      <div className="hidden md:flex"><Sidebar links={links} perfilPath={perfilPath} onLogout={salir} /></div>

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar titulo={titulo} pedidos={pedidos} />
        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-8 pb-24 md:pb-8">
          <Outlet context={outletContext} />
        </main>
      </div>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-cafe-sand flex" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={tab}>
            <Icon name={l.icono} className="w-[22px] h-[22px]" />{l.etiqueta}
          </NavLink>
        ))}
        <NavLink to={perfilPath} className={tab}><Icon name="user" className="w-[22px] h-[22px]" />Perfil</NavLink>
        <button onClick={salir} className="flex-1 h-14 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-red-600 cursor-pointer">
          <Icon name="logout" className="w-[22px] h-[22px]" />Salir
        </button>
      </nav>
    </div>
  );
}
