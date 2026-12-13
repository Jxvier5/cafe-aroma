// src/components/common/QuantityStepper.jsx
export default function QuantityStepper({ value, onChange, min = 1, max = 99 }) {
  const btn = 'w-9 h-9 rounded-full border border-stone-300 text-lg font-bold flex items-center justify-center disabled:opacity-40 active:scale-95 transition cursor-pointer disabled:cursor-not-allowed';
  return (
    <div className="inline-flex items-center gap-3">
      <button type="button" aria-label="Quitar uno" className={btn} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <span className="w-6 text-center font-extrabold text-sm tabular-nums">{value}</span>
      <button type="button" aria-label="Agregar uno" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}