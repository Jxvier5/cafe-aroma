// src/views/client/HomeView.jsx
import { Link } from 'react-router-dom';
import { BRAND } from '../../config/brandConfig';
import Icon from '../../components/ui/Icon';

export default function HomeView() {
  const { hero, benefits, banners, branches } = BRAND;
  return (
    <div className="space-y-12 md:space-y-16">
      <section className="relative overflow-hidden rounded-2xl min-h-[28rem] md:min-h-[34rem] text-white">
        <img src={hero.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-cafe-ink via-cafe-ink/75 to-cafe-ink/20" />
        <div className="relative z-10 min-h-[28rem] md:min-h-[34rem] flex flex-col justify-center p-6 md:p-12 max-w-2xl">
          <span className="self-start inline-flex px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm font-medium border border-white/20 backdrop-blur-sm">{hero.badge}</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05] mt-5 text-white">{hero.title}</h1>
          <span className="block w-14 h-1 rounded-full bg-cafe-brand mt-5" />
          <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-xl mt-5">{hero.text}</p>
          <div className="flex flex-wrap gap-3 pt-7">
            <Link to="/menu" className="px-6 py-3.5 bg-cafe-brand hover:bg-cafe-deep text-white font-semibold text-sm rounded-full transition-colors">{hero.cta}</Link>
            <Link to="/mis-pedidos" className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm rounded-full transition-colors backdrop-blur-sm">{hero.ctaSecondary}</Link>
          </div>
        </div>
      </section>

      <section className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 snap-x">
        {benefits.map((b) => (
          <div key={b.titulo} className="snap-start shrink-0 w-[78%] sm:w-80 md:w-auto p-5 rounded-xl bg-white border border-cafe-sand shadow-card">
            <div className="w-11 h-11 rounded-lg bg-orange-50 text-cafe-brand flex items-center justify-center">
              <Icon name={b.icono} className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-cafe-ink text-base mt-4">{b.titulo}</h3>
            <p className="text-stone-500 text-sm mt-1 leading-relaxed">{b.texto}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {banners.map((b) => (
          <article key={b.titulo} className="relative overflow-hidden rounded-2xl min-h-64 md:min-h-80 text-white group">
            <img src={b.imagen} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-cafe-ink via-cafe-ink/40 to-transparent" />
            <div className="relative z-10 h-full min-h-64 md:min-h-80 p-6 flex flex-col justify-end">
              <span className="self-start text-sm font-medium bg-white/15 border border-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full">{b.etiqueta}</span>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mt-3 leading-tight">{b.titulo}</h3>
              <Link to={b.to} className="mt-4 self-start px-5 py-2.5 bg-white text-cafe-ink font-semibold text-sm rounded-full hover:bg-cafe-brand hover:text-white transition-colors">{b.boton}</Link>
            </div>
          </article>
        ))}
      </section>

      <section>
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-semibold tracking-tight text-cafe-ink">Nuestras sucursales</h2>
          <Link to="/menu" className="text-sm font-semibold text-cafe-brand hover:text-cafe-deep transition-colors">Pedir ahora</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {branches.map((b) => (
            <div key={b.id} className="p-5 rounded-xl bg-white border border-cafe-sand shadow-card">
              <p className="font-semibold text-cafe-ink">{b.nombre}</p>
              <ul className="mt-3 space-y-2 text-sm text-stone-600">
                <li className="flex items-start gap-2.5"><Icon name="pin" className="w-4 h-4 mt-0.5 text-stone-400 shrink-0" /> {b.direccion}</li>
                <li className="flex items-start gap-2.5"><Icon name="clock" className="w-4 h-4 mt-0.5 text-stone-400 shrink-0" /> {b.horario}</li>
                <li className="flex items-start gap-2.5"><Icon name="phone" className="w-4 h-4 mt-0.5 text-stone-400 shrink-0" /> {b.telefono}</li>
              </ul>
            </div>
          ))}
        </div>
        <p className="text-sm text-stone-400 mt-12 text-center">{BRAND.footer}</p>
      </section>
    </div>
  );
}
