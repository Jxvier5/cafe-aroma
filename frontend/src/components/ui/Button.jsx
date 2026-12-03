// src/components/ui/Button.jsx
import React from 'react';

export default function Button({ 
  type = 'button', 
  variant = 'primary', 
  children, 
  onClick, 
  className = '', 
  disabled = false,
  ...props 
}) {
  const baseStyles = 'px-4 py-2 text-sm font-medium rounded-lg transition-all focus:outline-none flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none select-none';
  
  const variants = {
    primary: 'bg-[#6F4E37] text-white hover:bg-[#5A3E2B] shadow-sm',
    secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
    amber: 'bg-amber-700 text-white hover:bg-amber-800 shadow-md',
    dangerOutline: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200',
  };

  const selectedVariant = variants[variant] || variants.primary;

  return (
    <button 
      type={type}
      disabled={disabled}
      className={`${baseStyles} ${selectedVariant} ${className}`} 
      onClick={onClick} 
      {...props}
    >
      {children}
    </button>
  );
}