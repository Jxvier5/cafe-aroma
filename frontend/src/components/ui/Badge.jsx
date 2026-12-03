// src/components/ui/Badge.jsx
import React from 'react';

export default function Badge({ variant = 'default', children, className = '' }) {
  const styles = {
    default: 'bg-gray-100 text-gray-700 border border-gray-200',
    success: 'bg-green-50 text-green-700 border border-green-200',
    danger: 'bg-red-50 text-red-700 border border-red-200',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  };

  const selectedStyle = styles[variant] || styles.default;

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold select-none ${selectedStyle} ${className}`}>
      {children}
    </span>
  );
}