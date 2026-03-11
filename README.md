# Калькулятор себестоимости медуслуги

Веб-приложение для расчёта себестоимости медицинской услуги, проходной цены и маржи. Требует регистрации и входа.

## Технологии

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Auth:** Auth.js (NextAuth v5) + Credentials (email/password)
- **БД:** PostgreSQL + Prisma
- **Тема:** Light/Dark с сохранением в localStorage

## Требования

- Node.js 18+
- PostgreSQL

## Локальный запуск

### 1. Клонирование и зависимости

```bash
npm install
```

### 2. Переменные окружения

Скопируйте `.env.example` в `.env` и заполните:

```bash
cp .env.example .env
```

Обязательные переменные:

- `DATABASE_URL` — строка подключения к PostgreSQL (например: `postgresql://user:password@localhost:5432/med_calculator`)
- `AUTH_SECRET` — случайная строка минимум 32 символа (можно сгенерировать: `openssl rand -base64 32`)

### 3. База данных

```bash
# Создать таблицы
npm run db:push

# Создать первого администратора
npm run db:seed
```

По умолчанию создаётся пользователь:
- Email: `admin@example.com`
- Пароль: `admin123456`

Для своих данных задайте переменные `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` в `.env`.

### 4. Запуск

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000). Неавторизованные пользователи перенаправляются на `/login`.

## Регистрация и вход

- **Регистрация:** `/register` — создаёт пользователя с ролью USER
- **Вход:** `/login` — email + пароль
- **Выход:** кнопка «Выйти» в шапке

## Админ-панель

Пользователи с ролью ADMIN имеют доступ к `/admin/users` — список всех зарегистрированных пользователей (имя, email, роль, дата регистрации).

## Сборка и production

```bash
npm run build
npm start
```

## Тесты

```bash
npm test
```

## Структура проекта

- `app/page.tsx` — калькулятор (только для авторизованных)
- `app/login/`, `app/register/` — страницы входа и регистрации
- `app/admin/users/` — список пользователей (только ADMIN)
- `app/api/auth/` — Auth.js + регистрация
- `auth.ts` — конфигурация Auth.js
- `middleware.ts` — защита маршрутов
- `prisma/schema.prisma` — модель User
- `prisma/seed.ts` — создание первого администратора

## Деплой на Vercel

1. Подключите репозиторий к Vercel.
2. Добавьте переменные окружения: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL` (URL приложения).
3. Для PostgreSQL можно использовать Vercel Postgres, Neon, Supabase и т.п.
4. После первого деплоя выполните миграции и seed на своей БД (через CLI или скрипт).
