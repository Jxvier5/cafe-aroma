import { BRAND } from '../../../config/brandConfig';

export default function SidebarHeader() {
  return (
    <div className="mb-8 px-2 flex items-center gap-3">
      <img src={BRAND.logo} alt="" className="w-9 h-9 rounded-lg" />
      <div>
        <h1 className="text-base font-semibold text-white tracking-tight leading-tight">{BRAND.name}</h1>
        <p className="text-xs text-white/45 mt-0.5">Panel interno</p>
      </div>
    </div>
  );
}
