import SidebarHeader from './SidebarHeader';
import SidebarNav from './SidebarNav';
import SidebarUserMenu from './SidebarUserMenu';

export default function Sidebar({ links, perfilPath, onLogout }) {
  return (
    <aside className="w-64 h-full bg-cafe-ink text-white flex flex-col justify-between relative">
      <div className="p-5">
        <SidebarHeader />
        <SidebarNav links={links} />
      </div>
      <SidebarUserMenu perfilPath={perfilPath} onLogout={onLogout} />
    </aside>
  );
}
