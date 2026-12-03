// src/components/ui/Input.jsx
import React from 'react';

export default function Input({ label, type = 'text', className = '', ...props }) {
  const isFile = type === 'file';
  
  const fileStyles = 'p-2 text-xs file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100';
  const defaultStyles = 'p-2 text-sm';

  return (
    <div className="w-full">
      {label && <label className="block text-xs font-bold text-gray-500 mb-1">{label}</label>}
      <input 
        type={type}
        className={`w-full border border-gray-200 rounded-lg focus:outline-none focus:border-amber-600 transition-colors disabled:bg-gray-50 disabled:text-gray-400 ${
          isFile ? fileStyles : defaultStyles
        } ${className}`} 
        {...props} 
      />
    </div>
  );
}