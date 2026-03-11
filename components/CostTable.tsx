'use client';

import type { ReactNode } from 'react';

export interface CostTableColumn<T> {
  key: string;
  label: string;
  render: (row: T, onChange: (key: string, value: unknown) => void) => ReactNode;
}

interface CostTableProps<T extends { id: string }> {
  title: string;
  hint?: string;
  rows: T[];
  columns: CostTableColumn<T>[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, key: string, value: unknown) => void;
}

export function CostTable<T extends { id: string }>({
  title,
  hint,
  rows,
  columns,
  onAdd,
  onRemove,
  onUpdate,
}: CostTableProps<T>) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-[var(--text)]">{title}</h2>
        <button
          type="button"
          onClick={onAdd}
          className="w-full rounded-lg bg-[var(--accent)] px-3 py-2 text-sm font-medium text-white transition hover:opacity-90 sm:w-auto"
        >
          + Добавить позицию
        </button>
      </div>
      {hint && (
        <p className="mb-3 text-sm text-[var(--muted)]">{hint}</p>
      )}
      {/* Мобильные карточки */}
      <div className="space-y-3 sm:hidden">
        {rows.length === 0 ? (
          <p className="py-2 text-center text-sm text-[var(--muted)]">
            Нет позиций. Нажмите «Добавить позицию».
          </p>
        ) : (
          rows.map((row) => (
            <div
              key={row.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 shadow-xs"
            >
              <div className="space-y-2">
                {columns.map((col) => (
                  <div key={col.key} className="flex flex-col gap-1">
                    <span className="text-xs font-medium text-[var(--muted)]">
                      {col.label}
                    </span>
                    <div>{col.render(row, (key, value) => onUpdate(row.id, key, value))}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => onRemove(row.id)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-500/10"
                  aria-label="Удалить"
                >
                  🗑 удалить
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Таблица для более широких экранов */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--border)]/20 text-left text-[var(--muted)]">
              {columns.map((col) => (
                <th key={col.key} className="px-2 py-2 font-medium">
                  {col.label}
                </th>
              ))}
              <th className="w-16 px-2 py-2" aria-label="Удалить" />
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-2 py-4 text-center text-[var(--muted)]"
                >
                  Нет позиций. Нажмите «Добавить позицию».
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="border-b border-[var(--border)]/70">
                  {columns.map((col) => (
                    <td key={col.key} className="px-2 py-2">
                      {col.render(row, (key, value) => onUpdate(row.id, key, value))}
                    </td>
                  ))}
                  <td className="px-2 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => onRemove(row.id)}
                      className="rounded-md px-2 py-1 text-xs text-[var(--muted)] hover:bg-red-500/10 hover:text-red-600"
                      aria-label="Удалить"
                    >
                      🗑 удалить
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
