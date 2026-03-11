import type {
  CalculatorState,
  MaterialRow,
  LaborRow,
  RoomRow,
  EquipmentRow,
  ContractorRow,
} from '@/types';

let idCounter = 0;
export function nextId(): string {
  idCounter += 1;
  return `id-${idCounter}-${Date.now()}`;
}

export function defaultMaterialRow(): MaterialRow {
  return { id: nextId(), name: '', qty: 0, unitPrice: 0 };
}

export function defaultLaborRow(): LaborRow {
  return {
    id: nextId(),
    role: 'Врач',
    ratePerHour: 0,
    count: 1,
    coef: 1,
  };
}

export function defaultRoomRow(): RoomRow {
  return {
    id: nextId(),
    roomName: '',
    roomRatePerHour: 0,
    count: 1,
    coef: 1,
  };
}

export function defaultEquipmentRow(): EquipmentRow {
  return {
    id: nextId(),
    equipmentName: '',
    equipmentRatePerHour: 0,
    count: 1,
    coef: 1,
  };
}

export function defaultContractorRow(): ContractorRow {
  return { id: nextId(), name: '', qty: 0, unitPrice: 0 };
}

export function defaultState(): CalculatorState {
  return {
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
}
