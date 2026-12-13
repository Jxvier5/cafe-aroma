import { NavLink } from 'react-router-dom';

export default function SidebarNav({ links }) {
  return (
    <nav className="space-y-1">
      {links.map((l) => (
        <NavLink
          key={l.to} to={l.to} end={l.end}
          className={({ isActive }) => `w-full flex items-center space-x-3 px-4 py-2.5 border-l-4 transition-all text-left ${
            isActive ? 'bg-gray-50 text-cafe-brand font-semibold border-cafe-brand'
                     : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700 border-transparent font-medium'}`}
        >
          <span className="text-lg">{l.icono}</span>
          <span>{l.etiqueta}</span>
        </NavLink>
      ))}
    </nav>
  );
}