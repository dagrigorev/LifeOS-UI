# LifeOS Frontend MVP

Минимальный, но настоящий продуктовый клиент системы управления жизнью.

## Быстрый старт

```bash
npm install
cp .env.example .env        # укажи VITE_API_BASE_URL
npm run dev
```

> **Без бэкенда**: работает на mock-данных. Введи любой email/пароль на /login.

## Структура

```
src/
├── app/
│   ├── main.tsx               # Bootstrap: QueryClient, Router, Toaster
│   ├── router/AppRouter.tsx   # Protected routes
│   └── store/session.ts       # Zustand: auth + onboarding
├── pages/
│   ├── LoginPage / RegisterPage
│   ├── OnboardingPage         # 3-step wizard
│   ├── TodayPage              # Main screen: recommendations
│   ├── FeedbackPage           # Adaptive loop key screen
│   ├── InsightsPage
│   └── WeeklyReviewPage
├── widgets/
│   ├── AppShell               # Layout + bottom nav
│   ├── RecommendationCard
│   ├── TodaySummaryCard
│   ├── InsightCard
│   └── WeeklyStatsCard
└── shared/
    ├── api/client.ts          # Axios + JWT auto-refresh
    ├── api/schemas.ts         # Zod DTOs
    ├── api/mocks.ts           # Offline fallback data
    └── ui/                    # UI Kit (from lifeos-uikit)
```

## Routes

| Path                | Screen        | Guard              |
|---------------------|---------------|--------------------|
| `/login`            | Login         | Public             |
| `/register`         | Register      | Public             |
| `/onboarding`       | Setup wizard  | auth               |
| `/today`            | Today         | auth + onboarding  |
| `/insights`         | Insights      | auth + onboarding  |
| `/review`           | Weekly review | auth + onboarding  |
| `/feedback/:taskId` | Feedback      | auth + onboarding  |

## Stack

React 18 · TypeScript strict · Vite · Zustand · TanStack Query · React Router v6 · Zod · Axios · react-hot-toast

## Commands

```bash
npm run dev      # Dev server (port 5173)
npm run build    # Production build
npm run preview  # Preview prod build
```
