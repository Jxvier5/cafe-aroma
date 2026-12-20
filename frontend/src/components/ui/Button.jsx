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
  // Valores por defecto que no pisan lo que se pase por className
  const radius = /(^|\s)rounded/.test(className) ? '' : 'rounded-lg';
  const size = /(^|\s)text-(xs|sm|base)/.test(className) ? '' : 'text-sm';
  const padX = /(^|\s)p[x]?-/.test(className) ? '' : 'px-4';
  const padY = /(^|\s)p[y]?-/.test(className) ? '' : 'py-2.5';

  const baseStyles = `${padX} ${padY} ${size} ${radius} font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cafe-brand/50 focus-visible:ring-offset-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none`;

  const variants = {
    primary: 'bg-cafe-brand text-white hover:bg-cafe-deep',
    secondary: 'bg-white text-cafe-oscuro border border-cafe-sand hover:bg-cafe-mist',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    amber: 'bg-cafe-dark text-white hover:bg-cafe-ink',
    dangerOutline: 'bg-white text-red-600 border border-red-200 hover:bg-red-50',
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
