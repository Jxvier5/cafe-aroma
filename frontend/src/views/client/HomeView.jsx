// src/views/client/HomeView.jsx 
import { Link } from 'react-router-dom';
import { BRAND } from '../../config/brandConfig';

export default function HomeView() {
  const { hero, benefits, banners, branches } = BRAND;
  return (
    <div className="space-y-8 md:space-y-12">
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[440px]">
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center items-start gap-5 z-10">
            <span className="inline-flex px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold tracking-widest uppercase border border-amber-500/30">{hero.badge}</span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-amber-50">{hero.title}</h1>
            <p className="text-amber-100/80 text-sm md:text-base leading-relaxed max-w-xl">{hero.text}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/menu" className="px-7 py-3.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs uppercase tracking-wider rounded-full shadow-lg transition active:scale-95">{hero.cta}</Link>
              <Link to="/mis-pedidos" className="px-7 py-3.5 border-2 border-white/80 hover:bg-white hover:text-stone-900 font-bold text-xs uppercase tracking-wider rounded-full transition">{hero.ctaSecondary}</Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative h-52 lg:h-auto">
            <img src={hero.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-950/80 via-transparent lg:bg-gradient-to-r lg:from-amber-950/90 lg:to-transparent" />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {benefits.map((b) => (
          <div key={b.titulo} className="p-5 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-900 text-amber-100 flex items-center justify-center text-xl shrink-0">{b.icono}</div>
            <div>
              <h3 className="font-extrabold text-stone-900 text-sm">{b.titulo}</h3>
              <p className="text-stone-500 text-xs">{b.texto}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
        {banners.map((b) => (
          <div key={b.titulo} className="relative rounded-3xl overflow-hidden bg-stone-900 text-white p-6 md:p-8 flex flex-col justify-between h-64 md:h-80 group shadow-lg">
            <img src={b.imagen} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition duration-500" />
            <div className="relative z-10">
              <span className="text-amber-300 text-xs font-bold uppercase tracking-widest">{b.etiqueta}</span>
              <h3 className="text-xl md:text-2xl font-black mt-1">{b.titulo}</h3>
            </div>
            <div className="relative z-10">
              <Link to={b.to} className="inline-block px-6 py-2.5 bg-white text-stone-900 font-extrabold text-xs rounded-full hover:bg-amber-100 transition">{b.boton}</Link>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-black text-stone-900 mb-4">Nuestras sucursales</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {branches.map((b) => (
            <div key={b.id} className="p-5 rounded-2xl border border-stone-200 bg-stone-50/60">
              <p className="font-extrabold text-sm text-stone-900">📍 {b.nombre}</p>
              <p className="text-xs text-stone-500 mt-1">{b.direccion}</p>
              <p className="text-xs text-stone-500">🕒 {b.horario}</p>
              <p className="text-xs text-stone-500">📞 {b.telefono}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-stone-400 mt-6 text-center">{BRAND.footer}</p>
      </section>
    </div>
  );
}