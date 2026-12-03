// src/components/ui/Select.jsx
import React from 'react';

export default function Select({ label, children, className = '', ...props }) {
  return (
    <div className="w-full">
      {label && <label className="block text-xs font-bold text-gray-500 mb-1">{label}</label>}
      <select 
        className={`w-full p-2 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:border-amber-600 transition-colors ${className}`} 
        {...props}
      >
        {children}
      </select>
    </div>
  );
}