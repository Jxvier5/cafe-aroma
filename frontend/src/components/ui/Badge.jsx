// src/components/ui/Badge.jsx
import React from 'react';

export default function Badge({ variant = 'default', children, className = '' }) {
  const styles = {
    default: 'bg-cafe-mist text-stone-600 ring-cafe-sand',
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    danger: 'bg-red-50 text-red-700 ring-red-200',
    warning: 'bg-amber-50 text-amber-800 ring-amber-200',
    info: 'bg-sky-50 text-sky-700 ring-sky-200',
    primary: 'bg-orange-50 text-cafe-deep ring-orange-200',
  };

  const selectedStyle = styles[variant] || styles.default;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset select-none whitespace-nowrap ${selectedStyle} ${className}`}>
      {children}
    </span>
  );
}
