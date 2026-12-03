// src/App.jsx (o el archivo principal donde montas las vistas)
import React, { useState } from 'react';
import HomeView from './views/client/HomeView';
import MenuView from './views/client/MenuView';
import CartView from './views/client/CartView';
import CheckoutView from './views/client/CheckoutView';

export default function App() {
  // Inicializamos la pantalla en 'home' para que sea lo primero que se vea
  const [vistaActual, setVistaActual] = useState('home');

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans">
      {/* ========================================================= */}
      {/* NAVBAR GLOBAL                                            */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-50 bg-white border-b border-stone-200 px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-8">
          <div 
            onClick={() => setVistaActual('home')} 
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className="text-2xl">☕</span>
            <span className="font-black text-xl tracking-wider text-amber-950 uppercase">
              CAFÉ AROMA
            </span>
          </div>
          
          <nav className="hidden md:flex gap-6 font-extrabold text-xs tracking-widest text-stone-800 uppercase">
            <button 
              onClick={() => setVistaActual('home')}
              className={`hover:text-amber-800 transition ${vistaActual === 'home' ? 'text-amber-900 underline underline-offset-4 decoration-2' : ''}`}
            >
              Inicio
            </button>
            <button 
              onClick={() => setVistaActual('menu')}
              className={`hover:text-amber-800 transition ${vistaActual === 'menu' ? 'text-amber-900 underline underline-offset-4 decoration-2' : ''}`}
            >
              Menú
            </button>
            <button 
              onClick={() => setVistaActual('cart')}
              className={`hover:text-amber-800 transition ${vistaActual === 'cart' ? 'text-amber-900 underline underline-offset-4 decoration-2' : ''}`}
            >
              Carrito
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 font-bold text-xs text-stone-700 hover:text-amber-800 transition">
            📍 <span className="hidden sm:inline">Encontrar Sucursal</span>
          </button>
          <button className="px-4 py-2 border border-stone-900 rounded-full font-bold text-xs tracking-wider uppercase hover:bg-stone-100 transition">
            Iniciar Sesión
          </button>
        </div>
      </header>

      {/* ========================================================= */}
      {/* CONTENIDO DINÁMICO DE LA VISTA                            */}
      {/* ========================================================= */}
      <main className="max-w-[1440px] mx-auto px-6 py-4">
        {vistaActual === 'home' && (
          <HomeView onIrAlMenu={() => setVistaActual('menu')} />
        )}

        {vistaActual === 'menu' && (
          <MenuView />
        )}

        {vistaActual === 'cart' && (
          <CartView onIrACheckout={() => setVistaActual('checkout')} />
        )}

        {vistaActual === 'checkout' && (
          <CheckoutView />
        )}
      </main>

      {/* FOOTER INFERIOR TIPO STARBUCKS */}
      <footer className="fixed bottom-0 left-0 right-0 bg-amber-950 text-white py-3 px-8 z-40 flex items-center justify-between shadow-2xl border-t border-amber-900">
        <div>
          <p className="text-[10px] font-bold text-amber-200 uppercase tracking-wider">Disponibilidad de Productos</p>
          <p className="text-xs font-extrabold">Selecciona tu sucursal favorita</p>
        </div>
        <button className="bg-white text-amber-950 font-extrabold text-xs px-4 py-1.5 rounded-full hover:bg-amber-100 transition">
          Elegir Tienda 🛍️
        </button>
      </footer>
    </div>
  );
}