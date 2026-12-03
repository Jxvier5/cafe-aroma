// src/views/client/HomeView.jsx
import React from 'react';

export default function HomeView({ onIrAlMenu }) {
  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. HERO BANNER PRINCIPAL */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
          
          {/* Contenido Texto */}
          <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 flex flex-col justify-center items-start space-y-6 z-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold tracking-widest uppercase border border-amber-500/30">
              ✨ Edición Limitada
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight text-amber-50">
              Sabor Artesanal en Cada Gota
            </h1>
            <p className="text-amber-100/80 text-sm md:text-base leading-relaxed max-w-xl">
              Descubre nuestra nueva selección de granos tostados a mano y bebidas heladas preparadas al momento por nuestros baristas expertos.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onIrAlMenu}
                className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs uppercase tracking-wider rounded-full shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Explorar el Menú ☕
              </button>
              <button 
                onClick={onIrAlMenu}
                className="px-8 py-3.5 border-2 border-white/80 hover:bg-white hover:text-stone-900 font-bold text-xs uppercase tracking-wider rounded-full transition-all"
              >
                Ver Promociones
              </button>
            </div>
          </div>

          {/* Imagen Hero con Overlay */}
          <div className="lg:col-span-5 relative h-72 lg:h-auto">
            <img
              src="https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1000"
              alt="Café Artesanal Especial"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-950/80 via-transparent lg:bg-gradient-to-r lg:from-amber-950/90 lg:to-transparent" />
          </div>

        </div>
      </section>

      {/* 2. BARRA DESTACADA DE BENEFICIOS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-2xl bg-amber-900 text-amber-100 flex items-center justify-center text-xl flex-shrink-0">
            🌱
          </div>
          <div>
            <h3 className="font-extrabold text-stone-900 text-sm">100% Granos Orgánicos</h3>
            <p className="text-stone-500 text-xs">Cosechados de forma ética y sustentable.</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-2xl bg-amber-900 text-amber-100 flex items-center justify-center text-xl flex-shrink-0">
            🥐
          </div>
          <div>
            <h3 className="font-extrabold text-stone-900 text-sm">Repostería Recién Horneada</h3>
            <p className="text-stone-500 text-xs">Hecha cada mañana en nuestra cocina.</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-center gap-4 hover:shadow-md transition">
          <div className="w-12 h-12 rounded-2xl bg-amber-900 text-amber-100 flex items-center justify-center text-xl flex-shrink-0">
            ⚡
          </div>
          <div>
            <h3 className="font-extrabold text-stone-900 text-sm">Pick-Up Rápido</h3>
            <p className="text-stone-500 text-xs">Ordena por la app y retira sin filas.</p>
          </div>
        </div>
      </section>

      {/* 3. BANNERS SECUNDARIOS (FAVORITOS DE TEMPORADA) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Tarjeta 1 */}
        <div className="relative rounded-3xl overflow-hidden bg-stone-900 text-white p-8 flex flex-col justify-between h-80 group shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800" 
            alt="Cold Brew"
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition duration-500"
          />
          <div className="relative z-10">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Recomendado</span>
            <h3 className="text-2xl font-black mt-1">Cold Brew & Espuma de Vainilla</h3>
          </div>
          <div className="relative z-10">
            <button 
              onClick={onIrAlMenu}
              className="px-6 py-2.5 bg-white text-stone-900 font-extrabold text-xs rounded-full hover:bg-amber-100 transition"
            >
              Pedir Cold Brew
            </button>
          </div>
        </div>

        {/* Tarjeta 2 */}
        <div className="relative rounded-3xl overflow-hidden bg-amber-950 text-white p-8 flex flex-col justify-between h-80 group shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800" 
            alt="Repostería"
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition duration-500"
          />
          <div className="relative z-10">
            <span className="text-amber-300 text-xs font-bold uppercase tracking-widest">Para Acompañar</span>
            <h3 className="text-2xl font-black mt-1">Croissants & Panadería Artesanal</h3>
          </div>
          <div className="relative z-10">
            <button 
              onClick={onIrAlMenu}
              className="px-6 py-2.5 bg-amber-500 text-stone-950 font-extrabold text-xs rounded-full hover:bg-amber-400 transition"
            >
              Ver Repostería
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}