// src/views/client/HomeView.jsx
import { Link } from 'react-router-dom';
import { BRAND } from '../../config/brandConfig';

export default function HomeView() {
  const { hero, benefits, banners, branches } = BRAND;
  return (
    <div className="space-y-7 md:space-y-10">
      <section className="relative overflow-hidden rounded-[1.75rem] min-h-[28rem] md:min-h-[32rem] text-white shadow-float">
        <img src={hero.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-ink via-cafe-ink/50 to-cafe-ink/10" />
        <div className="relative z-10 min-h-[28rem] md:min-h-[32rem] flex flex-col justify-end p-6 md:p-10 max-w-2xl">
          <span className="self-start inline-flex px-3 py-1 rounded-full bg-white/15 text-cafe-accent text-[11px] font-bold tracking-wide border border-white/20 backdrop-blur-sm">{hero.badge}</span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] mt-4 text-white">{hero.title}</h1>
          <p className="text-white/85 text-sm md:text-base leading-relaxed max-w-xl mt-3">{hero.text}</p>
          <div className="flex flex-wrap gap-3 pt-5">
            <Link to="/menu" className="px-6 py-3.5 bg-cafe-accent hover:bg-white text-cafe-ink font-extrabold text-sm rounded-full shadow-float transition active:scale-95">{hero.cta}</Link>
            <Link to="/mis-pedidos" className="px-6 py-3.5 border border-white/70 hover:bg-white hover:text-cafe-ink font-bold text-sm rounded-full transition">{hero.ctaSecondary}</Link>
          </div>
        </div>
      </section>

      <section className="flex md:grid md:grid-cols-3 gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 snap-x">
        {benefits.map((b) => (
          <div key={b.titulo} className="snap-start shrink-0 w-[78%] sm:w-80 md:w-auto p-4 rounded-3xl bg-cafe-foam border border-white shadow-card flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cafe-sand text-xl flex items-center justify-center shrink-0">{b.icono}</div>
            <div>
              <h3 className="font-bold text-cafe-ink text-sm">{b.titulo}</h3>
              <p className="text-stone-500 text-xs mt-0.5 leading-relaxed">{b.texto}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {banners.map((b) => (
          <article key={b.titulo} className="relative overflow-hidden rounded-[1.6rem] min-h-64 md:min-h-80 text-white shadow-card group">
            <img src={b.imagen} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-cafe-ink via-cafe-ink/35 to-transparent" />
            <div className="relative z-10 h-full min-h-64 md:min-h-80 p-6 flex flex-col justify-end">
              <span className="text-cafe-accent text-[11px] font-bold uppercase tracking-widest">{b.etiqueta}</span>
              <h3 className="font-display text-2xl md:text-3xl mt-1 leading-tight">{b.titulo}</h3>
              <Link to={b.to} className="mt-4 self-start px-5 py-2.5 bg-white text-cafe-ink font-extrabold text-xs rounded-full hover:bg-cafe-accent transition">{b.boton}</Link>
            </div>
          </article>
        ))}
      </section>

      <section>
        <div className="flex items-end justify-between mb-3">
          <h2 className="font-display text-2xl text-cafe-ink">Nuestras sucursales</h2>
          <Link to="/menu" className="text-xs font-bold text-cafe-brand">Pedir ahora</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {branches.map((b) => (
            <div key={b.id} className="p-4 rounded-3xl bg-cafe-foam border border-white shadow-card">
              <p className="font-extrabold text-sm text-cafe-ink">{b.nombre}</p>
              <p className="text-xs text-stone-500 mt-1">{b.direccion}</p>
              <p className="text-xs text-stone-500 mt-0.5">{b.horario}</p>
              <p className="text-xs font-semibold text-cafe-brand mt-2">{b.telefono}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-stone-400 mt-8 text-center">{BRAND.footer}</p>
      </section>
    </div>
  );
}
