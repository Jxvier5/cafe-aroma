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
  const baseStyles = 'px-4 py-2.5 text-sm font-semibold rounded-xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cafe-accent/70 flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none select-none';

  const variants = {
    primary: 'bg-cafe-brand text-white hover:bg-cafe-dark shadow-sm',
    secondary: 'bg-white text-cafe-oscuro border border-cafe-sand hover:bg-cafe-crema',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
    amber: 'bg-cafe-honey text-white hover:bg-cafe-brand shadow-sm',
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