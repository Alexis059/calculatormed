'use client';

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  className?: string;
  suffix?: string;
  inputMode?: 'decimal' | 'numeric';
}

function parseNum(v: string): number {
  if (v === '' || v === '-') return 0;
  const n = Number(v.replace(',', '.'));
  return Number.isNaN(n) ? 0 : n;
}

export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder = '0',
  className = '',
  suffix,
  inputMode = 'decimal',
}: NumberInputProps) {
  const clamp = (n: number) => {
    let x = n;
    if (min != null && x < min) x = min;
    if (max != null && x > max) x = max;
    return x;
  };

  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <input
        type="text"
        inputMode={inputMode}
        value={String(value)}
        onChange={(e) => {
          const n = parseNum(e.target.value);
          onChange(clamp(n));
        }}
        onBlur={(e) => {
          const n = parseNum(e.target.value);
          const clamped = clamp(n);
          if (clamped !== value) onChange(clamped);
        }}
        placeholder={placeholder}
        className="w-full min-w-0 rounded border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
      />
      {suffix && <span className="whitespace-nowrap text-sm text-[var(--muted)]">{suffix}</span>}
    </span>
  );
}
