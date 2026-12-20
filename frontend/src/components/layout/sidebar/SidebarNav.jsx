import { NavLink } from 'react-router-dom';
import Icon from '../../ui/Icon';

export default function SidebarNav({ links }) {
  return (
    <nav className="space-y-1">
      {links.map((l) => (
        <NavLink
          key={l.to} to={l.to} end={l.end}
          className={({ isActive }) => `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left text-sm ${
            isActive ? 'bg-white/10 text-white font-medium'
                     : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
        >
          {({ isActive }) => (
            <>
              <Icon name={l.icono} className={`w-5 h-5 ${isActive ? 'text-cafe-accent' : ''}`} />
              <span>{l.etiqueta}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
