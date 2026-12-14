// src/components/ui/Input.jsx
import React from 'react';

export default function Input({ label, type = 'text', className = '', ...props }) {
  const isFile = type === 'file';
  
  const fileStyles = 'p-2 text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-cafe-sand file:text-cafe-dark hover:file:bg-cafe-accent/40';
  const defaultStyles = 'px-3.5 py-2.5 text-sm';

  return (
    <div className="w-full">
      {label && <label className="block text-xs font-semibold text-cafe-dark/70 mb-1.5">{label}</label>}
      <input
        type={type}
        className={`w-full bg-cafe-foam border border-cafe-sand rounded-xl focus:outline-none focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/20 transition-colors disabled:bg-cafe-crema disabled:text-stone-400 ${
          isFile ? fileStyles : defaultStyles
        } ${className}`}
        {...props}
      />
    </div>
  );
}