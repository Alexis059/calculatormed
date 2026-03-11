import {
  materialsCost,
  laborCost,
  payrollTaxes,
  roomCost,
  equipmentCost,
  contractorsCost,
  totalCost,
  netPrice,
  revenueTax,
  partnerFee,
  profit,
  marginPctFact,
  passPrice,
} from '@/lib/calc';
import type { CalculatorState } from '@/types';

const defaultState: CalculatorState = {
  serviceDurationMinutes: 30,
  materials: [],
  labor: [],
  payrollTaxPct: 30,
  rooms: [],
  equipment: [],
  contractors: [],
  overheadMode: 'fixed',
  overheadFixed: 0,
  overheadPct: 0,
  marketPrice: 0,
  discountPct: 0,
  revenueTaxPct: 6,
  partnerFeePct: 0,
  targetMarginPct: 20,
};

describe('materialsCost', () => {
  it('sums qty * unitPrice', () => {
    const rows = [
      { id: '1', name: 'A', qty: 2, unitPrice: 100 },
      { id: '2', name: 'B', qty: 1, unitPrice: 50 },
    ];
    expect(materialsCost(rows)).toBe(250);
  });

  it('returns 0 for empty', () => {
    expect(materialsCost([])).toBe(0);
  });
});

describe('laborCost', () => {
  it('computes ratePerHour * (T/60) * count * coef', () => {
    const rows = [
      { id: '1', role: 'Врач' as const, ratePerHour: 6000, count: 1, coef: 1 },
    ];
    expect(laborCost(rows, 30)).toBe(3000);
  });
});

describe('payrollTaxes', () => {
  it('computes LaborCost * (pct/100)', () => {
    expect(payrollTaxes(10000, 30)).toBe(3000);
  });
  it('clamps pct to 0..100', () => {
    expect(payrollTaxes(100, 150)).toBe(100);
    expect(payrollTaxes(100, -10)).toBe(0);
  });
});

describe('totalCost', () => {
  it('returns overhead fixed when only overhead set', () => {
    const state: CalculatorState = {
      ...defaultState,
      overheadFixed: 1000,
    };
    expect(totalCost(state)).toBe(1000);
  });
});

describe('passPrice', () => {
  it('computes TotalCost / (1 - t - m)', () => {
    const p = passPrice(740, 6, 0, 20);
    expect(p).toBeCloseTo(1000, 0);
  });

  it('returns null when denominator <= 0', () => {
    expect(passPrice(100, 50, 50, 20)).toBeNull();
    expect(passPrice(100, 100, 0, 0)).toBeNull();
  });
});

describe('netPrice', () => {
  it('applies discount', () => {
    expect(netPrice(1000, 10)).toBe(900);
  });
});

describe('profit and marginPctFact', () => {
  it('profit = netPrice - totalCost - revenueTax - partnerFee', () => {
    expect(profit(1000, 600, 60, 0)).toBe(340);
  });
  it('marginPctFact = profit / netPrice * 100', () => {
    expect(marginPctFact(200, 1000)).toBe(20);
  });
});
