import SidebarHeader from './SidebarHeader';
import SidebarNav from './SidebarNav';
import SidebarUserMenu from './SidebarUserMenu';

export default function Sidebar({ links, perfilPath, onLogout }) {
  return (
    <aside className="w-64 h-full bg-white border-r border-gray-200 flex flex-col justify-between relative">
      <div className="p-6">
        <SidebarHeader />
        <SidebarNav links={links} />
      </div>
      <SidebarUserMenu perfilPath={perfilPath} onLogout={onLogout} />
    </aside>
  );
}