// src/components/ui/Card.jsx
import React from 'react';
import Icon from './Icon';

export default function Card({ title, value, icon, description }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-cafe-sand shadow-card flex items-start justify-between gap-4">
      <div className="min-w-0">
        <span className="text-sm text-stone-500">{title}</span>
        <h3 className="text-3xl font-semibold tracking-tight text-cafe-ink tabular-nums mt-1.5">{value ?? 0}</h3>
        {description && <p className="text-xs text-stone-400 mt-1">{description}</p>}
      </div>
      {icon && (
        <span className="w-10 h-10 rounded-lg bg-orange-50 text-cafe-brand flex items-center justify-center shrink-0">
          <Icon name={icon} className="w-5 h-5" />
        </span>
      )}
    </div>
  );
}
