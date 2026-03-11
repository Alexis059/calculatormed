import type {
  MaterialRow,
  LaborRow,
  RoomRow,
  EquipmentRow,
  ContractorRow,
  CalculatorState,
} from '@/types';

const T = (state: CalculatorState) => state.serviceDurationMinutes;

/** Расходники: Σ(qty * unitPrice) */
export function materialsCost(rows: MaterialRow[]): number {
  return rows.reduce(
    (sum, r) => sum + (Number(r.qty) || 0) * (Number(r.unitPrice) || 0),
    0
  );
}

/** Персонал: по строке ratePerHour * (T/60) * count * coef */
function laborItemCost(row: LaborRow, minutes: number): number {
  const t = minutes / 60;
  const count = Number(row.count);
  const coef = Number(row.coef);
  return (
    (Number(row.ratePerHour) || 0) *
    t *
    (Number.isNaN(count) ? 1 : count) *
    (Number.isNaN(coef) || coef === 0 ? 1 : coef)
  );
}

export function laborCost(rows: LaborRow[], minutes: number): number {
  return rows.reduce((sum, r) => sum + laborItemCost(r, minutes), 0);
}

/** Налоги с ФОТ: LaborCost * (payrollTaxPct / 100) */
export function payrollTaxes(laborCostVal: number, payrollTaxPct: number): number {
  const pct = Math.max(0, Math.min(100, Number(payrollTaxPct) || 0));
  return laborCostVal * (pct / 100);
}

/** Кабинет: roomRatePerHour * (T/60) * count * coef */
function roomItemCost(row: RoomRow, minutes: number): number {
  const t = minutes / 60;
  const count = Number(row.count);
  const coef = Number(row.coef);
  return (
    (Number(row.roomRatePerHour) || 0) *
    t *
    (Number.isNaN(count) ? 1 : count) *
    (Number.isNaN(coef) || coef === 0 ? 1 : coef)
  );
}

export function roomCost(rows: RoomRow[], minutes: number): number {
  return rows.reduce((sum, r) => sum + roomItemCost(r, minutes), 0);
}

/** Оборудование: equipmentRatePerHour * (T/60) * count * coef */
function equipmentItemCost(row: EquipmentRow, minutes: number): number {
  const t = minutes / 60;
  const count = Number(row.count);
  const coef = Number(row.coef);
  return (
    (Number(row.equipmentRatePerHour) || 0) *
    t *
    (Number.isNaN(count) ? 1 : count) *
    (Number.isNaN(coef) || coef === 0 ? 1 : coef)
  );
}

export function equipmentCost(rows: EquipmentRow[], minutes: number): number {
  return rows.reduce((sum, r) => sum + equipmentItemCost(r, minutes), 0);
}

/** Подрядчики: Σ(qty * unitPrice) */
export function contractorsCost(rows: ContractorRow[]): number {
  return rows.reduce(
    (sum, r) => sum + (Number(r.qty) || 0) * (Number(r.unitPrice) || 0),
    0
  );
}

/** База прямых затрат (для накладных %) */
export function baseDirect(state: CalculatorState): number {
  const mat = materialsCost(state.materials);
  const lab = laborCost(state.labor, T(state));
  const tax = payrollTaxes(lab, state.payrollTaxPct);
  const room = roomCost(state.rooms, T(state));
  const equip = equipmentCost(state.equipment, T(state));
  const contr = contractorsCost(state.contractors);
  return mat + contr + lab + tax + room + equip;
}

/** Накладные */
export function overheadCost(state: CalculatorState): number {
  if (state.overheadMode === 'fixed') {
    return Math.max(0, Number(state.overheadFixed) || 0);
  }
  const base = baseDirect(state);
  const pct = Math.max(0, Math.min(100, Number(state.overheadPct) || 0));
  return base * (pct / 100);
}

/** Итоговая себестоимость */
export function totalCost(state: CalculatorState): number {
  const mat = materialsCost(state.materials);
  const lab = laborCost(state.labor, T(state));
  const tax = payrollTaxes(lab, state.payrollTaxPct);
  const room = roomCost(state.rooms, T(state));
  const equip = equipmentCost(state.equipment, T(state));
  const contr = contractorsCost(state.contractors);
  const over = overheadCost(state);
  return mat + contr + lab + tax + room + equip + over;
}

/** NetPrice = marketPrice * (1 - discountPct/100) */
export function netPrice(marketPrice: number, discountPct: number): number {
  const p = Number(marketPrice) || 0;
  const d = Math.max(0, Math.min(100, Number(discountPct) || 0));
  return p * (1 - d / 100);
}

/** Налог с выручки */
export function revenueTax(netPriceVal: number, revenueTaxPct: number): number {
  const pct = Math.max(0, Math.min(100, Number(revenueTaxPct) || 0));
  return netPriceVal * (pct / 100);
}

/** Комиссия партнёра */
export function partnerFee(netPriceVal: number, partnerFeePct: number): number {
  const pct = Math.max(0, Math.min(100, Number(partnerFeePct) || 0));
  return netPriceVal * (pct / 100);
}

/** Прибыль */
export function profit(
  netPriceVal: number,
  totalCostVal: number,
  revTax: number,
  partnerFeeVal: number
): number {
  return netPriceVal - totalCostVal - revTax - partnerFeeVal;
}

/** Фактическая маржа % */
export function marginPctFact(profitVal: number, netPriceVal: number): number {
  if (netPriceVal <= 0) return 0;
  return (profitVal / netPriceVal) * 100;
}

/** Проходная цена: TotalCost / (1 - t - m), где t = налог+комиссия, m = целевая маржа */
export function passPrice(
  totalCostVal: number,
  revenueTaxPct: number,
  partnerFeePct: number,
  targetMarginPct: number
): number | null {
  const t = (Number(revenueTaxPct) || 0) / 100 + (Number(partnerFeePct) || 0) / 100;
  const m = (Number(targetMarginPct) || 0) / 100;
  const denom = 1 - t - m;
  if (denom <= 0) return null;
  return totalCostVal / denom;
}
