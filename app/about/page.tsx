export default function AboutPage() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h1 className="text-2xl font-bold text-[var(--text)]">О калькуляторе</h1>
      <p className="text-[var(--muted)]">
        Калькулятор себестоимости медицинской услуги позволяет оценить прямые и косвенные
        затраты, проходную цену и маржинальность. Все расчёты выполняются локально в браузере,
        данные никуда не передаются.
      </p>
      <h2 className="text-lg font-semibold text-[var(--text)]">Дисклеймер</h2>
      <p className="text-[var(--muted)] text-sm">
        Результаты носят оценочный характер. Для принятия решений используйте консультации
        бухгалтерии и актуальные нормативы по налогам и взносам.
      </p>
      <p className="mt-4">
        <a href="/" className="text-[var(--accent)] hover:underline">
          ← Вернуться к калькулятору
        </a>
      </p>
    </div>
  );
}
