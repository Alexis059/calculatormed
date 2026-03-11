'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--card)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold text-[var(--text)]">
            Калькулятор медуслуги
          </Link>
          {session && (
            <>
              <Link href="/about" className="text-sm text-[var(--muted)] hover:text-[var(--text)]">
                О проекте
              </Link>
              {session.user?.role === 'ADMIN' && (
                <Link href="/admin/users" className="text-sm text-[var(--muted)] hover:text-[var(--text)]">
                  Пользователи
                </Link>
              )}
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          {status === 'loading' && (
            <span className="text-sm text-[var(--muted)]">…</span>
          )}
          {status === 'authenticated' && session?.user && (
            <>
              <span className="text-sm text-[var(--muted)]">
                {session.user.email}
              </span>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/login' })}
                className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)] hover:bg-[var(--border)]/30"
              >
                Выйти
              </button>
            </>
          )}
          {status === 'unauthenticated' && (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)] hover:bg-[var(--border)]/30"
              >
                Войти
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
              >
                Регистрация
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
