// src/components/ui/Input.jsx
import React from 'react';

export default function Input({ label, type = 'text', className = '', tone = 'light', ...props }) {
  const isFile = type === 'file';
  const dark = tone === 'dark';

  const fileStyles = dark
    ? 'p-2 text-xs text-white/70 file:mr-2 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-white/10 file:text-white'
    : 'p-2 text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-cafe-mist file:text-cafe-oscuro hover:file:bg-cafe-sand';
  const defaultStyles = 'px-3.5 py-2.5 text-sm';

  const tone_ = dark
    ? 'bg-white/5 border border-white/15 text-white placeholder:text-white/35 focus:border-cafe-accent focus:ring-2 focus:ring-cafe-accent/20 disabled:text-white/40'
    : 'bg-white border border-cafe-sand text-cafe-ink placeholder:text-stone-400 focus:border-cafe-brand focus:ring-2 focus:ring-cafe-brand/15 disabled:bg-cafe-mist disabled:text-stone-400';

  return (
    <div className="w-full">
      {label && <label className={`block text-sm font-medium mb-1.5 ${dark ? 'text-white/80' : 'text-cafe-oscuro'}`}>{label}</label>}
      <input
        type={type}
        className={`w-full rounded-lg focus:outline-none transition-colors ${tone_} ${isFile ? fileStyles : defaultStyles} ${className}`}
        {...props}
      />
    </div>
  );
}
