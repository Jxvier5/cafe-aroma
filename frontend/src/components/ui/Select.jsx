// src/components/ui/Select.jsx
import React from 'react';

export default function Select({ label, children, className = '', ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-cafe-oscuro mb-1.5">{label}</label>}
      <select
        className={`w-full px-3.5 py-2.5 border border-cafe-sand rounded-lg bg-white text-sm text-cafe-ink focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 transition-colors ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}
