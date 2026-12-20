// src/components/common/QuantityStepper.jsx
import Icon from '../ui/Icon';

export default function QuantityStepper({ value, onChange, min = 1, max = 99 }) {
  const btn = 'w-9 h-9 flex items-center justify-center text-cafe-oscuro hover:bg-cafe-mist disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer';
  return (
    <div className="inline-flex items-center rounded-lg border border-cafe-sand bg-white">
      <button type="button" aria-label="Quitar uno" className={`${btn} rounded-l-lg`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Icon name="minus" className="w-4 h-4" />
      </button>
      <span className="w-9 text-center font-semibold text-sm tabular-nums text-cafe-ink select-none">{value}</span>
      <button type="button" aria-label="Agregar uno" className={`${btn} rounded-r-lg`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Icon name="plus" className="w-4 h-4" />
      </button>
    </div>
  );
}
