# Health OS

A phone dashboard with scrolling sample plans and unsaved daily metrics

Tools · Reference scaffold · 2026

## What it is

Health OS fits daily metrics, a workout and a meal plan on one phone screen. Scroll either list and the weight, sleep and calorie fields stay in view.

## What it does

- **Daily metrics.** With an existing session, the page loads today’s Supabase row into editable fields.
- **Sample plans.** The workout and meal lists scroll inside their own cards. Both use fixed examples instead of database rows.
- **Access rules.** `supabase/schema.sql` defines `daily_metrics`, `workouts` and `meals`. Row-level security restricts users to their own records.
- **Standalone display.** The web manifest requests standalone mode. Production builds generate a service worker with next-pwa.

## How it is used

Set up a Supabase project and schema, then inspect `http://localhost:3000` in a mobile viewport on the development computer.

Development commands

```
npm install
npm run dev
```

## Under the hood

- Page: A Next.js 14 server component in `app/page.tsx` requests the user and today’s metrics.
- Interface: Tailwind CSS with `DailyMetrics`, `WorkoutRoutine` and `MealPlan`
- Data: `@supabase/ssr` provides a browser client and a cookie-based server client.
- Schema: Postgres policies use `auth.uid()` alongside a `meal_type` enum and an `updated_at` trigger.

Languages in the public source · TypeScript, PLpgSQL, JavaScript

## Where it stands

I haven’t verified who wrote the code. This is an interface reference only.

The tracker is unfinished. Metric edits stay on the page and never save. No sign-in page creates the required session. Both manifest icons are missing.

## Source

- [Source · Health-os](https://github.com/vasu-devs/Health-os)
- [Reviewed revision · a5c037fb](https://github.com/vasu-devs/Health-os/commit/a5c037fb4e24c1ebe348a0c21de193e1102d4c8b)
