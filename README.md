# ✨ AI Email Generator

An AI-powered email generation platform built with **Next.js 16**, **React 19**, and **Google Gemini AI**.

The application allows users to generate professional emails with different tones, lengths, and additional instructions. It includes authentication, a responsive dashboard, pricing page, landing page, dark/light theme, and modern UI built with shadcn/ui.

---

# 🚀 Demo

Local development:

http://localhost:3000

---

# 📦 Installation

Clone repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Configure environment variables

Create

```
.env.local
```

and add

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

GOOGLE_GENERATIVE_AI_API_KEY=
```

Run development server

```bash
npm run dev
```

Production build

```bash
npm run build
```

Run production

```bash
npm run start
```

---

# 🛠 Technologies

## Frontend

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS Modules
- Tailwind CSS v4
- shadcn/ui
- Lucide React

## Forms

- React Hook Form
- Zod

## Authentication

- Supabase Auth

## AI

- Google Gemini API

## Utilities

- Sonner
- clsx
- tailwind-merge
- Framer Motion

---

# 📁 Project Structure

```

app/
├── dashboard/
├── pricing/
├── login/
├── register/
├── api/
├── layout.tsx
└── page.tsx

components/
├── auth/
├── dashboard/
├── landing/
├── layout/
├── pricing/
├── profile/
├── providers/
├── shared/
└── ui/

constants/

lib/

types/

public/

```

---

# ✨ Features

- AI email generation
- Google Gemini integration
- User authentication
- Dashboard
- Landing page
- Pricing page
- User profile
- Responsive design
- Dark / Light theme
- Protected routes
- Form validation
- Modern UI

---

# 🎨 UI

The project follows a modern SaaS design inspired by:

- Stripe
- Linear
- Vercel

Features include:

- responsive layout
- reusable UI components
- CSS variables for theme switching
- smooth animations
- glassmorphism
- consistent spacing system

---

# 🔒 Authentication

Authentication is implemented using Supabase.

Features:

- Register
- Login
- Logout
- Protected Dashboard
- Route protection
- Session management

---

# 🤖 AI Integration

Email generation is powered by **Google Gemini**.

Users can specify:

- Topic
- Tone
- Length
- Additional instructions

The generated response is displayed inside the dashboard and can be copied with one click.

---

# 🌗 Theme

The application supports:

- Dark Mode
- Light Mode

Theme switching is implemented using:

- next-themes
- CSS Variables

---

# 📱 Responsive

Optimized for:

- Desktop
- Tablet
- Mobile

---

# 📌 Design Decisions

During development several architectural decisions were made:

- App Router instead of Pages Router
- Components separated by feature folders
- CSS Modules for local styling
- shadcn/ui for reusable UI
- Centralized theme using CSS variables
- Shared UI components
- Feature-based architecture
- Reusable layout components

---

# ⚡ Performance

- Server Components where possible
- Client Components only when needed
- Optimized images
- Lazy rendering
- Reusable components
- Minimal client-side JavaScript

---

# 👨‍💻 Author

Developed as part of an AI Frontend Developer technical assessment.

# ✨ AI Email Generator

Современное веб-приложение для генерации профессиональных электронных писем с помощью искусственного интеллекта.

Проект разработан на **Next.js 16** с использованием **React 19**, **TypeScript**, **Google Gemini AI** и **Supabase**. Пользователь может зарегистрироваться, авторизоваться, создавать AI-письма с различными параметрами, просматривать личный кабинет и использовать светлую или темную тему оформления.

---

# 🚀 Запуск проекта

## 1. Клонировать репозиторий

```bash
git clone <repository-url>
```

## 2. Установить зависимости

```bash
npm install
```

## 3. Создать файл окружения

Создайте файл

```
.env.local
```

и добавьте необходимые переменные:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

GOOGLE_GENERATIVE_AI_API_KEY=
```

## 4. Запустить проект

```bash
npm run dev
```

Проект будет доступен по адресу

```
http://localhost:3000
```

---

# 📦 Сборка проекта

Создание production-сборки

```bash
npm run build
```

Запуск production версии

```bash
npm run start
```

---

# 🛠 Используемые технологии

## Frontend

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS Modules
- Tailwind CSS v4
- shadcn/ui
- Lucide React

## Работа с формами

- React Hook Form
- Zod

## Авторизация

- Supabase Authentication

## Искусственный интеллект

- Google Gemini API

## Дополнительные библиотеки

- Sonner
- clsx
- tailwind-merge
- Framer Motion

---

# 📁 Структура проекта

```
app/
├── dashboard/
├── pricing/
├── login/
├── register/
├── api/
├── layout.tsx
└── page.tsx

components/
├── auth/
├── dashboard/
├── landing/
├── layout/
├── pricing/
├── profile/
├── providers/
├── shared/
└── ui/

constants/

lib/

types/

public/
```

---

# ✨ Основной функционал

- Регистрация пользователей
- Авторизация
- Выход из аккаунта
- Защищённые маршруты
- Генерация электронных писем через Google Gemini AI
- Настройка темы письма
- Выбор тона письма
- Выбор длины письма
- Дополнительные инструкции для AI
- Копирование результата одним кликом
- Личный кабинет пользователя
- Страница тарифов
- Лендинг
- Светлая и тёмная темы
- Полностью адаптивный интерфейс

---

# 🎨 Дизайн

При разработке интерфейса использовались современные подходы, вдохновлённые такими продуктами, как:

- Stripe
- Linear
- Vercel

Особенности интерфейса:

- адаптивная верстка;
- единая система компонентов;
- использование CSS Variables;
- современные анимации;
- стеклянные эффекты (Glassmorphism);
- единая система отступов и размеров.

---

# 🔒 Авторизация

Для хранения пользователей используется **Supabase Authentication**.

Реализованы:

- регистрация;
- вход;
- выход;
- защита Dashboard;
- управление пользовательской сессией.

---

# 🤖 Интеграция с искусственным интеллектом

Генерация писем осуществляется с помощью **Google Gemini API**.

Пользователь может указать:

- тему письма;
- тон;
- длину;
- дополнительные пожелания.

После генерации письмо отображается в Dashboard и может быть скопировано одной кнопкой.

---

# 🌗 Темы оформления

Проект поддерживает:

- 🌙 Тёмную тему
- ☀️ Светлую тему

Переключение реализовано с помощью библиотеки **next-themes** и CSS-переменных.

---

# 📱 Адаптивность

Приложение корректно отображается на:

- Desktop
- Laptop
- Tablet
- Mobile

---

# 📌 Архитектурные решения

Во время разработки были приняты следующие решения:

- использование App Router вместо Pages Router;
- разделение компонентов по функциональным модулям;
- применение CSS Modules для локальной стилизации;
- использование shadcn/ui для повторно используемых компонентов;
- централизованное управление темами через CSS Variables;
- повторное использование компонентов Layout;
- строгая типизация с помощью TypeScript;

---

# ⚡ Оптимизация

В проекте использованы современные подходы к оптимизации:

- Server Components там, где это возможно;
- Client Components только при необходимости;
- повторное использование компонентов;
- минимизация клиентского JavaScript;
- удобная структура проекта для дальнейшего масштабирования.

---

# 👨‍💻 Автор

Проект разработан в рамках выполнения тестового задания на позицию **AI Frontend Developer**.
