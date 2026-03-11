/** Строка расходников/препаратов */
export interface MaterialRow {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
}

/** Роли персонала */
export type StaffRole = 'Врач' | 'Медсестра' | 'Анестезиолог' | 'Администратор' | 'Другое';

/** Строка персонала */
export interface LaborRow {
  id: string;
  role: StaffRole;
  ratePerHour: number;
  count: number;
  coef: number;
}

/** Строка кабинета */
export interface RoomRow {
  id: string;
  roomName: string;
  roomRatePerHour: number;
  count: number;
  coef: number;
}

/** Строка оборудования */
export interface EquipmentRow {
  id: string;
  equipmentName: string;
  equipmentRatePerHour: number;
  count: number;
  coef: number;
}

/** Строка подрядчиков */
export interface ContractorRow {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
}

export type OverheadMode = 'fixed' | 'percent';

export interface CalculatorState {
  serviceDurationMinutes: number;
  materials: MaterialRow[];
  labor: LaborRow[];
  payrollTaxPct: number;
  rooms: RoomRow[];
  equipment: EquipmentRow[];
  contractors: ContractorRow[];
  overheadMode: OverheadMode;
  overheadFixed: number;
  overheadPct: number;
  marketPrice: number;
  discountPct: number;
  revenueTaxPct: number;
  partnerFeePct: number;
  targetMarginPct: number;
}
