// src/components/ui/Card.jsx
import React from 'react';

export default function Card({ title, value, icon, description }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-400">{title}</span>
        {icon && <span className="text-2xl select-none">{icon}</span>}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-cafe-oscuro">{value ?? 0}</h3>
        {description && <p className="text-xs text-gray-400 mt-1">{description}</p>}
      </div>
    </div>
  );
}