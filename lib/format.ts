const ruNumber = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const ruNumberDec = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});

/** Форматирование денег в рублях */
export function formatMoney(value: number): string {
  if (Number.isNaN(value) || !Number.isFinite(value)) return '0 ₽';
  return `${ruNumber.format(Math.round(value))} ₽`;
}

/** Форматирование процента */
export function formatPct(value: number, decimals = 1): string {
  if (Number.isNaN(value) || !Number.isFinite(value)) return '0%';
  return `${ruNumberDec.format(value)}%`;
}
