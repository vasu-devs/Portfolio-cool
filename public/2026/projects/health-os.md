# Health OS

A mobile dashboard with sample workouts and unsaved metrics

Tools · Reference scaffold · 2026

## What it is

Health OS is the first screen of a phone-sized health dashboard: one page with today's weight, sleep and calories, a workout and a meal plan, built as a progressive web app with Next.js 14 and Supabase. The repository is a starting scaffold with a database schema behind it, not a working tracker yet.

## What it does

- **One screen, no page scroll.** The dashboard is fixed to the height of the phone's screen. Only the workout and meal lists scroll, inside their own cards.
- **Three daily numbers.** Weight, sleep and calories are editable fields. For a signed-in user the page loads today's row from Supabase, but edits stay in the page and are not saved.
- **Sample workout and meals.** The workout and the meal plan are fixed sample lists in the code. They are not read from the database.
- **A schema ready for real data.** `supabase/schema.sql` defines `daily_metrics`, `workouts` and `meals` tables with row-level security, so a user can read and write only their own rows.
- **Set up as a PWA.** It has a web manifest with standalone display, and next-pwa generates a service worker in production builds.

## How it is used

The dashboard expects a Supabase project and schema as well as the Next.js app. The README lists the commands below. On the development computer, use a mobile viewport at `http://localhost:3000` to inspect the layout.

From the README

```
npm install
npm run dev
```

## Under the hood

- Page: `app/page.tsx`: a server component that asks Supabase for the user and today's `daily_metrics` row
- Components: `DailyMetrics` (client side), `WorkoutRoutine` and `MealPlan`
- Data: Supabase through `@supabase/ssr`, with a cookie-based server client and a browser client
- Schema: Postgres tables with policies on `auth.uid()`, a `meal_type` enum and an `updated_at` trigger
- Styling and PWA: Tailwind CSS and next-pwa

Languages in the public source · TypeScript, PLpgSQL, JavaScript

## Where it stands

I haven’t verified authorship of the code in this repository. This entry documents the interface as a reference.

It is unfinished, and its README says so: the metric inputs are not wired to persistence, and the two app icons the manifest points to are still to be added (they are not in the repository). There is no sign-in page, so nothing in the repository creates the session the dashboard looks for.

## Source

- [Source · Health-os](https://github.com/vasu-devs/Health-os)
- [Reviewed revision · a5c037fb](https://github.com/vasu-devs/Health-os/commit/a5c037fb4e24c1ebe348a0c21de193e1102d4c8b)
