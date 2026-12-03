// src/views/client/CartView.jsx
import React from 'react';

export default function CartView({ onIrACheckout }) {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-extrabold mb-6 text-stone-900">Tu Carrito de Compras</h1>
      <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 text-center">
        <p className="text-stone-500 text-sm mb-4">Aún no has agregado productos a tu pedido.</p>
        <button 
          onClick={onIrACheckout}
          className="bg-amber-900 text-white px-6 py-2 rounded-full font-bold text-xs hover:bg-amber-950 transition"
        >
          Proceder al Pago
        </button>
      </div>
    </div>
  );
}