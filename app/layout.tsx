import type { Metadata } from 'next';
import './globals.css';
import { SessionProvider } from '@/components/SessionProvider';
import { Header } from '@/components/Header';

const themeScript = `
(function() {
  var theme = localStorage.getItem('theme');
  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
})();
`;

export const metadata: Metadata = {
  title: 'Калькулятор себестоимости медуслуги',
  description: 'Расчёт себестоимости, проходной цены и маржи медицинской услуги',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg)] antialiased">
        <SessionProvider>
          <Header />
          <main className="mx-auto w-full max-w-4xl px-3 py-4 sm:px-4 sm:py-6">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
