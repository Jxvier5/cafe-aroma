import { BRAND } from '../../../config/brandConfig';

export default function SidebarHeader() {
  return (
    <div className="mb-8 px-2 flex items-center gap-2.5">
      <img src={BRAND.logo} alt="" className="w-9 h-9 rounded-lg" />
      <div>
        <h1 className="text-lg font-bold text-cafe-brand tracking-tight leading-tight">{BRAND.name}</h1>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Panel interno</p>
      </div>
    </div>
  );
}