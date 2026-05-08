# SplitTrack SaaS (React + Firebase)

Production-grade expense tracker SaaS built with Vite, React, React Router, Firebase, Firestore, Zustand, Tailwind CSS, and Chart.js.

## Tech Stack

- React + Vite
- React Router (route-level lazy loading)
- Firebase Auth + Firestore + Storage
- Zustand (UI state), Context API (auth state)
- Tailwind CSS
- Chart.js via `react-chartjs-2`

## Features Implemented

- Premium landing page
- Auth: login, register, forgot password, protected routes
- Dashboard widgets and analytics charts
- Expense management: create/edit/delete, recurring, search, filters, sorting, pagination
- Group management with split method metadata
- Budget management with progress indicators
- Reports page with CSV and print-to-PDF export flow
- Dark mode
- Responsive desktop/tablet/mobile experience with mobile bottom navigation
- Loading skeletons, empty states, error states, optimistic updates

## Folder Structure

```txt
src/
├── app/
├── routes/
├── pages/
├── components/
│   ├── ui/
│   ├── charts/
│   ├── tables/
│   ├── forms/
│   ├── layout/
│   ├── feedback/
│   └── modals/
├── features/
│   ├── auth/
│   ├── expenses/
│   ├── groups/
│   ├── budgets/
│   ├── analytics/
│   └── reports/
├── hooks/
├── services/
├── firebase/
├── utils/
├── constants/
├── context/
├── store/
├── styles/
└── assets/
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env template and configure Firebase keys:

```bash
cp .env.example .env
```

3. Run development server:

```bash
npm run dev
```

4. Production build:

```bash
npm run build
npm run preview
```

## Firebase Rules

Firestore security rules are included in:

- `firestore.rules`
- `firestore.indexes.json`

These enforce authenticated access, user-scoped data, and group permission checks.

## Deployment

- Vercel: build command `npm run build`, output `dist`
- Firebase Hosting: `firebase deploy`

