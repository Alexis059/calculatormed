'use client';

import { useCallback, useMemo, useState } from 'react';
import type { CalculatorState, MaterialRow, LaborRow, RoomRow, EquipmentRow, ContractorRow, StaffRole } from '@/types';
import {
  materialsCost,
  laborCost,
  payrollTaxes,
  roomCost,
  equipmentCost,
  contractorsCost,
  overheadCost,
  totalCost,
  netPrice,
  revenueTax,
  partnerFee,
  profit,
  marginPctFact,
  passPrice,
} from '@/lib/calc';
import { formatMoney, formatPct } from '@/lib/format';
import {
  defaultState,
  defaultMaterialRow,
  defaultLaborRow,
  defaultRoomRow,
  defaultEquipmentRow,
  defaultContractorRow,
} from '@/lib/defaults';
import { CostTable, type CostTableColumn } from '@/components/CostTable';
import { Summary } from '@/components/Summary';
import { NumberInput } from '@/components/NumberInput';

const STAFF_ROLES: StaffRole[] = ['Врач', 'Медсестра', 'Анестезиолог', 'Администратор', 'Другое'];

function useCalculatorState(initial: CalculatorState) {
  const [state, setState] = useState<CalculatorState>(initial);

  const update = useCallback(<K extends keyof CalculatorState>(key: K, value: CalculatorState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
  }, []);

  const updateMaterial = useCallback((id: string, key: string, value: unknown) => {
    setState((s) => ({
      ...s,
      materials: s.materials.map((r) =>
        r.id === id ? { ...r, [key]: value } : r
      ),
    }));
  }, []);

  const updateLabor = useCallback((id: string, key: string, value: unknown) => {
    setState((s) => ({
      ...s,
      labor: s.labor.map((r) => (r.id === id ? { ...r, [key]: value } : r)),
    }));
  }, []);

  const updateRoom = useCallback((id: string, key: string, value: unknown) => {
    setState((s) => ({
      ...s,
      rooms: s.rooms.map((r) => (r.id === id ? { ...r, [key]: value } : r)),
    }));
  }, []);

  const updateEquipment = useCallback((id: string, key: string, value: unknown) => {
    setState((s) => ({
      ...s,
      equipment: s.equipment.map((r) =>
        r.id === id ? { ...r, [key]: value } : r
      ),
    }));
  }, []);

  const updateContractor = useCallback((id: string, key: string, value: unknown) => {
    setState((s) => ({
      ...s,
      contractors: s.contractors.map((r) =>
        r.id === id ? { ...r, [key]: value } : r
      ),
    }));
  }, []);

  const addMaterial = useCallback(() => {
    setState((s) => ({ ...s, materials: [...s.materials, defaultMaterialRow()] }));
  }, []);
  const removeMaterial = useCallback((id: string) => {
    setState((s) => ({ ...s, materials: s.materials.filter((r) => r.id !== id) }));
  }, []);

  const addLabor = useCallback(() => {
    setState((s) => ({ ...s, labor: [...s.labor, defaultLaborRow()] }));
  }, []);
  const removeLabor = useCallback((id: string) => {
    setState((s) => ({ ...s, labor: s.labor.filter((r) => r.id !== id) }));
  }, []);

  const addRoom = useCallback(() => {
    setState((s) => ({ ...s, rooms: [...s.rooms, defaultRoomRow()] }));
  }, []);
  const removeRoom = useCallback((id: string) => {
    setState((s) => ({ ...s, rooms: s.rooms.filter((r) => r.id !== id) }));
  }, []);

  const addEquipment = useCallback(() => {
    setState((s) => ({ ...s, equipment: [...s.equipment, defaultEquipmentRow()] }));
  }, []);
  const removeEquipment = useCallback((id: string) => {
    setState((s) => ({ ...s, equipment: s.equipment.filter((r) => r.id !== id) }));
  }, []);

  const addContractor = useCallback(() => {
    setState((s) => ({ ...s, contractors: [...s.contractors, defaultContractorRow()] }));
  }, []);
  const removeContractor = useCallback((id: string) => {
    setState((s) => ({ ...s, contractors: s.contractors.filter((r) => r.id !== id) }));
  }, []);

  const reset = useCallback(() => {
    setState(defaultState());
  }, []);

  return {
    state,
    update,
    updateMaterial,
    updateLabor,
    updateRoom,
    updateEquipment,
    updateContractor,
    addMaterial,
    removeMaterial,
    addLabor,
    removeLabor,
    addRoom,
    removeRoom,
    addEquipment,
    removeEquipment,
    addContractor,
    removeContractor,
    reset,
  };
}

const materialsColumns: CostTableColumn<MaterialRow>[] = [
  {
    key: 'name',
    label: 'Наименование',
    render: (r, onChange) => (
      <input
        type="text"
        value={r.name}
        onChange={(e) => onChange('name', e.target.value)}
        className="w-full rounded border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
        placeholder="Название"
      />
    ),
  },
  {
    key: 'qty',
    label: 'Кол-во',
    render: (r, onChange) => (
      <NumberInput
        value={r.qty}
        onChange={(v) => onChange('qty', Math.max(0, v))}
        min={0}
        inputMode="numeric"
      />
    ),
  },
  {
    key: 'unitPrice',
    label: 'Цена за ед., ₽',
    render: (r, onChange) => (
      <NumberInput
        value={r.unitPrice}
        onChange={(v) => onChange('unitPrice', Math.max(0, v))}
        min={0}
      />
    ),
  },
];

const laborColumns: CostTableColumn<LaborRow>[] = [
  {
    key: 'role',
    label: 'Роль',
    render: (r, onChange) => (
      <select
        value={r.role}
        onChange={(e) => onChange('role', e.target.value as StaffRole)}
        className="w-full rounded border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
      >
        {STAFF_ROLES.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>
    ),
  },
  {
    key: 'ratePerHour',
    label: 'Стоимость часа, ₽/час',
    render: (r, onChange) => (
      <NumberInput
        value={r.ratePerHour}
        onChange={(v) => onChange('ratePerHour', Math.max(0, v))}
        min={0}
      />
    ),
  },
  {
    key: 'count',
    label: 'Кол-во',
    render: (r, onChange) => (
      <NumberInput
        value={r.count}
        onChange={(v) => onChange('count', Math.max(0, v))}
        min={0}
        inputMode="numeric"
      />
    ),
  },
  {
    key: 'coef',
    label: 'Коэф.',
    render: (r, onChange) => (
      <NumberInput
        value={r.coef}
        onChange={(v) => onChange('coef', Math.max(0, v))}
        min={0}
        step={0.1}
      />
    ),
  },
];

const roomColumns: CostTableColumn<RoomRow>[] = [
  {
    key: 'roomName',
    label: 'Помещение',
    render: (r, onChange) => (
      <input
        type="text"
        value={r.roomName}
        onChange={(e) => onChange('roomName', e.target.value)}
        className="w-full rounded border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
        placeholder="Название"
      />
    ),
  },
  {
    key: 'roomRatePerHour',
    label: '₽/час',
    render: (r, onChange) => (
      <NumberInput
        value={r.roomRatePerHour}
        onChange={(v) => onChange('roomRatePerHour', Math.max(0, v))}
        min={0}
      />
    ),
  },
  {
    key: 'count',
    label: 'Кол-во',
    render: (r, onChange) => (
      <NumberInput
        value={r.count}
        onChange={(v) => onChange('count', Math.max(0, v))}
        min={0}
        inputMode="numeric"
      />
    ),
  },
  {
    key: 'coef',
    label: 'Коэф.',
    render: (r, onChange) => (
      <NumberInput
        value={r.coef}
        onChange={(v) => onChange('coef', Math.max(0, v))}
        min={0}
        step={0.1}
      />
    ),
  },
];

const equipmentColumns: CostTableColumn<EquipmentRow>[] = [
  {
    key: 'equipmentName',
    label: 'Оборудование',
    render: (r, onChange) => (
      <input
        type="text"
        value={r.equipmentName}
        onChange={(e) => onChange('equipmentName', e.target.value)}
        className="w-full rounded border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
        placeholder="Название"
      />
    ),
  },
  {
    key: 'equipmentRatePerHour',
    label: '₽/час',
    render: (r, onChange) => (
      <NumberInput
        value={r.equipmentRatePerHour}
        onChange={(v) => onChange('equipmentRatePerHour', Math.max(0, v))}
        min={0}
      />
    ),
  },
  {
    key: 'count',
    label: 'Кол-во',
    render: (r, onChange) => (
      <NumberInput
        value={r.count}
        onChange={(v) => onChange('count', Math.max(0, v))}
        min={0}
        inputMode="numeric"
      />
    ),
  },
  {
    key: 'coef',
    label: 'Коэф.',
    render: (r, onChange) => (
      <NumberInput
        value={r.coef}
        onChange={(v) => onChange('coef', Math.max(0, v))}
        min={0}
        step={0.1}
      />
    ),
  },
];

const contractorsColumns: CostTableColumn<ContractorRow>[] = [
  {
    key: 'name',
    label: 'Наименование',
    render: (r, onChange) => (
      <input
        type="text"
        value={r.name}
        onChange={(e) => onChange('name', e.target.value)}
        className="w-full rounded border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
        placeholder="Название"
      />
    ),
  },
  {
    key: 'qty',
    label: 'Кол-во',
    render: (r, onChange) => (
      <NumberInput
        value={r.qty}
        onChange={(v) => onChange('qty', Math.max(0, v))}
        min={0}
      />
    ),
  },
  {
    key: 'unitPrice',
    label: 'Цена за ед., ₽',
    render: (r, onChange) => (
      <NumberInput
        value={r.unitPrice}
        onChange={(v) => onChange('unitPrice', Math.max(0, v))}
        min={0}
      />
    ),
  },
];

export default function CalculatorPage() {
  const {
    state,
    update,
    updateMaterial,
    updateLabor,
    updateRoom,
    updateEquipment,
    updateContractor,
    addMaterial,
    removeMaterial,
    addLabor,
    removeLabor,
    addRoom,
    removeRoom,
    addEquipment,
    removeEquipment,
    addContractor,
    removeContractor,
    reset,
  } = useCalculatorState(defaultState());

  const T = state.serviceDurationMinutes;
  const validT = T > 0;

  const matCost = useMemo(() => materialsCost(state.materials), [state.materials]);
  const labCost = useMemo(() => laborCost(state.labor, T), [state.labor, T]);
  const taxCost = useMemo(
    () => payrollTaxes(labCost, state.payrollTaxPct),
    [labCost, state.payrollTaxPct]
  );
  const roomCostVal = useMemo(() => roomCost(state.rooms, T), [state.rooms, T]);
  const equipCost = useMemo(() => equipmentCost(state.equipment, T), [state.equipment, T]);
  const contrCost = useMemo(() => contractorsCost(state.contractors), [state.contractors]);
  const overCost = useMemo(() => overheadCost(state), [state]);
  const totalCostVal = useMemo(() => totalCost(state), [state]);

  const summaryItems = useMemo(() => {
    if (totalCostVal <= 0) return [];
    const items = [
      { label: 'Материалы', value: matCost, pct: (matCost / totalCostVal) * 100, color: 'bg-sky-500' },
      { label: 'Персонал', value: labCost, pct: (labCost / totalCostVal) * 100, color: 'bg-amber-500' },
      { label: 'Налоги ФОТ', value: taxCost, pct: (taxCost / totalCostVal) * 100, color: 'bg-rose-500' },
      { label: 'Кабинет', value: roomCostVal, pct: (roomCostVal / totalCostVal) * 100, color: 'bg-emerald-500' },
      { label: 'Оборудование', value: equipCost, pct: (equipCost / totalCostVal) * 100, color: 'bg-violet-500' },
      { label: 'Подрядчики', value: contrCost, pct: (contrCost / totalCostVal) * 100, color: 'bg-orange-500' },
      { label: 'Накладные', value: overCost, pct: (overCost / totalCostVal) * 100, color: 'bg-teal-500' },
    ];
    return items;
  }, [totalCostVal, matCost, labCost, taxCost, roomCostVal, equipCost, contrCost, overCost]);

  const netPriceVal = useMemo(
    () => netPrice(state.marketPrice, state.discountPct),
    [state.marketPrice, state.discountPct]
  );
  const revTax = useMemo(
    () => revenueTax(netPriceVal, state.revenueTaxPct),
    [netPriceVal, state.revenueTaxPct]
  );
  const partnerFeeVal = useMemo(
    () => partnerFee(netPriceVal, state.partnerFeePct),
    [netPriceVal, state.partnerFeePct]
  );
  const profitVal = useMemo(
    () => profit(netPriceVal, totalCostVal, revTax, partnerFeeVal),
    [netPriceVal, totalCostVal, revTax, partnerFeeVal]
  );
  const marginFact = useMemo(
    () => marginPctFact(profitVal, netPriceVal),
    [profitVal, netPriceVal]
  );
  const passPriceVal = useMemo(
    () =>
      passPrice(
        totalCostVal,
        state.revenueTaxPct,
        state.partnerFeePct,
        state.targetMarginPct
      ),
    [totalCostVal, state.revenueTaxPct, state.partnerFeePct, state.targetMarginPct]
  );
  const priceBelowPass = netPriceVal > 0 && passPriceVal != null && netPriceVal < passPriceVal;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* 0) Время оказания услуги */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-[var(--text)]">
          Время оказания услуги
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <div className="w-full max-w-xs">
            <label className="mb-1 block text-sm text-[var(--muted)]">
              Время, минут
            </label>
            <NumberInput
              value={state.serviceDurationMinutes}
              onChange={(v) => update('serviceDurationMinutes', v > 0 ? v : 1)}
              min={1}
              inputMode="numeric"
            />
          </div>
          {!validT && (
            <p className="text-sm text-amber-600 dark:text-amber-400">
              Введите значение &gt; 0. Используется для расчёта затрат персонала, кабинета и оборудования.
            </p>
          )}
        </div>
      </section>

      {/* A) Расходники */}
      <CostTable
        title="Расходники и препараты"
        rows={state.materials}
        columns={materialsColumns}
        onAdd={addMaterial}
        onRemove={removeMaterial}
        onUpdate={updateMaterial}
      />

      {/* B) Персонал */}
      <CostTable
        title="Персонал"
        hint="Затраты считаются автоматически по времени оказания услуги (T)."
        rows={state.labor}
        columns={laborColumns}
        onAdd={addLabor}
        onRemove={removeLabor}
        onUpdate={updateLabor}
      />

      {/* B2) Налоги с ФОТ */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-[var(--text)]">
          Налоги с ФОТ
        </h2>
        <p className="mb-2 text-sm text-[var(--muted)]">
          Расчёт: {state.payrollTaxPct}% от затрат на персонал. Например: ~30% взносы работодателя.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Процент, %</label>
            <NumberInput
              value={state.payrollTaxPct}
              onChange={(v) => update('payrollTaxPct', Math.max(0, Math.min(100, v)))}
              min={0}
              max={100}
              step={0.1}
            />
          </div>
          <div className="text-[var(--text)]">
            Сумма: <strong>{formatMoney(taxCost)}</strong>
          </div>
          <button
            type="button"
            onClick={() => update('payrollTaxPct', 30)}
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-sm hover:bg-[var(--border)]/30"
          >
            Сбросить к 30%
          </button>
        </div>
      </section>

      {/* C) Кабинет */}
      <CostTable
        title="Кабинет (помещение)"
        rows={state.rooms}
        columns={roomColumns}
        onAdd={addRoom}
        onRemove={removeRoom}
        onUpdate={updateRoom}
      />

      {/* D) Оборудование */}
      <CostTable
        title="Оборудование"
        rows={state.equipment}
        columns={equipmentColumns}
        onAdd={addEquipment}
        onRemove={removeEquipment}
        onUpdate={updateEquipment}
      />

      {/* E) Подрядчики */}
      <CostTable
        title="Подрядчики / лаборатория"
        rows={state.contractors}
        columns={contractorsColumns}
        onAdd={addContractor}
        onRemove={removeContractor}
        onUpdate={updateContractor}
      />

      {/* F) Накладные */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-[var(--text)]">
          Накладные расходы
        </h2>
        <div className="mb-3 flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="overhead"
              checked={state.overheadMode === 'fixed'}
              onChange={() => update('overheadMode', 'fixed')}
              className="text-[var(--accent)]"
            />
            <span>Фиксированная сумма, ₽</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="overhead"
              checked={state.overheadMode === 'percent'}
              onChange={() => update('overheadMode', 'percent')}
              className="text-[var(--accent)]"
            />
            <span>Процент от прямых затрат</span>
          </label>
        </div>
        {state.overheadMode === 'fixed' ? (
          <NumberInput
            value={state.overheadFixed}
            onChange={(v) => update('overheadFixed', Math.max(0, v))}
            min={0}
          />
        ) : (
          <NumberInput
            value={state.overheadPct}
            onChange={(v) => update('overheadPct', Math.max(0, Math.min(100, v)))}
            min={0}
            max={100}
            suffix="%"
          />
        )}
      </section>

      {/* G) Итоги */}
      <Summary totalCost={totalCostVal} items={summaryItems} />

      {/* H) Финансовая модель */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[var(--text)]">
          Финансовая модель
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Цена прайса, ₽</label>
            <NumberInput
              value={state.marketPrice}
              onChange={(v) => update('marketPrice', Math.max(0, v))}
              min={0}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Скидка, %</label>
            <NumberInput
              value={state.discountPct}
              onChange={(v) => update('discountPct', Math.max(0, Math.min(100, v)))}
              min={0}
              max={100}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Налог с выручки, %</label>
            <NumberInput
              value={state.revenueTaxPct}
              onChange={(v) => update('revenueTaxPct', Math.max(0, Math.min(100, v)))}
              min={0}
              max={100}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Комиссия партнёра, %</label>
            <NumberInput
              value={state.partnerFeePct}
              onChange={(v) => update('partnerFeePct', Math.max(0, Math.min(100, v)))}
              min={0}
              max={100}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-[var(--muted)]">Целевая маржа, %</label>
            <NumberInput
              value={state.targetMarginPct}
              onChange={(v) => update('targetMarginPct', Math.max(0, Math.min(100, v)))}
              min={0}
              max={100}
            />
          </div>
        </div>
        <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
          <p className="text-[var(--text)]">
            <strong>Проходная цена</strong> (под целевую маржу):{' '}
            {passPriceVal != null
              ? formatMoney(passPriceVal)
              : '— Невозможно при таких налогах/комиссии/марже'}
          </p>
          <p className="text-[var(--text)]">
            <strong>Фактическая маржа</strong> при текущей цене: {formatPct(marginFact)}
          </p>
          <p className="text-[var(--text)]">
            <strong>Прибыль</strong>: {formatMoney(profitVal)}
          </p>
          {netPriceVal > 0 && (
            <p>
              Статус:{' '}
              {priceBelowPass ? (
                <span className="font-medium text-amber-600 dark:text-amber-400">
                  Цена ниже проходной
                </span>
              ) : (
                <span className="font-medium text-emerald-600 dark:text-emerald-400">OK</span>
              )}
            </p>
          )}
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[var(--text)] hover:bg-[var(--border)]/30"
        >
          Сбросить
        </button>
      </div>
    </div>
  );
}
