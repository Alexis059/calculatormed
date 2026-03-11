'use client';

import { formatMoney, formatPct } from '@/lib/format';

export interface SummaryItem {
  label: string;
  value: number;
  pct: number;
  color: string;
}

const DEFAULT_COLORS = [
  'bg-sky-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-emerald-500',
  'bg-violet-500',
  'bg-orange-500',
  'bg-teal-500',
];

interface SummaryProps {
  totalCost: number;
  items: SummaryItem[];
  title?: string;
}

export function Summary({ totalCost, items, title = 'Итоги и структура затрат' }: SummaryProps) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-[var(--text)]">{title}</h2>
      <div className="mb-4 text-xl font-bold text-[var(--text)] sm:text-2xl">
        Себестоимость: {formatMoney(totalCost)}
      </div>
      {totalCost > 0 && (
        <>
          <div className="mb-4 flex h-8 overflow-hidden rounded-lg border border-[var(--border)]">
            {items
              .filter((i) => i.value > 0)
              .map((item, idx) => (
                <div
                  key={item.label}
                  className={`${item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length]} min-w-0 transition-all`}
                  style={{ width: `${item.pct}%` }}
                  title={`${item.label}: ${formatMoney(item.value)} (${formatPct(item.pct)})`}
                />
              ))}
          </div>
          <ul className="space-y-1 text-sm">
            {items.map((item, idx) => (
              <li
                key={item.label}
                className="flex flex-wrap items-center justify-between gap-1 sm:gap-2"
              >
                <span className="flex items-center gap-2 text-sm">
                  <span
                    className={`inline-block h-3 w-3 rounded-full ${item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length]}`}
                  />
                  {item.label}
                </span>
                <span className="text-right text-xs text-[var(--muted)] sm:text-sm">
                  {formatMoney(item.value)} ({formatPct(item.pct)})
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
