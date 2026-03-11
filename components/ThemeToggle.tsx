'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | null;

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(null);

  useEffect(() => {
    const stored = localStorage.getItem('theme') as Theme | null;
    if (stored) {
      setTheme(stored);
      return;
    }
    setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  if (theme === null) {
    return (
      <div className="h-9 w-24 rounded-lg bg-[var(--border)]/50 animate-pulse" aria-hidden />
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm transition hover:bg-[var(--border)]/30"
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
    >
      <span aria-hidden>{isDark ? '☀️' : '🌙'}</span>
      <span>Тема</span>
    </button>
  );
}
