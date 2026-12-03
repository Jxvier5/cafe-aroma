// src/views/client/CheckoutView.jsx
import React from 'react';

export default function CheckoutView() {
  return (
    <div className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-extrabold mb-6 text-stone-900">Finalizar Pedido</h1>
      <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">Nombre para el pedido</label>
          <input type="text" className="w-full px-4 py-2 border rounded-lg text-sm" placeholder="Ej. Carlos" />
        </div>
        <button className="w-full bg-amber-900 text-white py-3 rounded-full font-bold text-xs uppercase tracking-wider">
          Confirmar Pedido
        </button>
      </div>
    </div>
  );
}