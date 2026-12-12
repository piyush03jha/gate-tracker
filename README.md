# GATE Tracker

A responsive, private-by-default personal GATE study tracker. Preloaded with the supplied GATE CS & IT syllabus (13 subjects, 63 topics), including General Aptitude (Quantitative, Analytical, Spatial and Verbal), separate C Programming and Data Structures and only the first three Engineering Mathematics topics. New browser profiles start with this syllabus; existing users can choose **Subjects → Load GATE CS syllabus** to add missing topics without replacing their saved progress. All subjects and topics remain editable. PYQ targets start unset.

- Subjects: theory completion, PYQ target/solved counts, topic test completion derived from test history, subject and mixed test counts.
- Daily planner: date-specific targets and actual quantities, completion rate, notes and optional subject/topic links. Copy remaining work to another day without changing history.
- Tests: topic, subject, mixed (two or more subjects), full mock; scores, total marks, correct/wrong/skipped questions and notes.
- Analytics: normalized scores, latest/best/average, change versus previous test of the same type, subject readiness and seven-day target completion.
- Backup: export and restore JSON. Data is stored locally in the browser, per site origin; guest mode works locally; optional Supabase authentication and cross-device sync are available. Export backups regularly.

## Local development

Requires Node.js 22+ and npm.

```sh
npm install
npm run dev
npm test
npm run build
```

Open http://localhost:5173.

## Vercel

Import this repository from GitHub in Vercel. Use Other as the framework preset, repository root as root directory, `npm run build` as build command, and `public` as output directory. Production deployments require Supabase credentials to prevent accidentally publishing a guest-only build. Local guest mode needs no environment variables. Deploy main. Browser data is specific to the deployment domain and browser profile.

## Tracking definitions

A topic is ready when theory is marked complete, a positive PYQ target has been reached, and at least one topic test is recorded. PYQ counts and planner actuals are independently entered; logging a test automatically updates test coverage but does not silently change daily goals. Scores are entered after any negative marking and comparisons use percentage points. Scores of different tests are not necessarily comparable in difficulty. All daily dates use India Standard Time.

## Preparation tools

Revision schedules automatically start when theory is completed (including previously completed topics on upgrade). Recall intervals are 1, 3, 7, 14, 30, 60 and 90 days. Weak topics use the latest three topic-test percentages (below 60%) and unresolved mistakes. Study time is manually logged, and reports cover rolling 7 or 30 days. Exam and syllabus dates are user-defined; no unverified exam date is hardcoded. Older backups are accepted and upgraded in memory.

## Cloud accounts & sync (Supabase)

1. Create a Supabase project at https://supabase.com/dashboard.
2. Open SQL Editor and execute `supabase/schema.sql`. It creates one JSON snapshot per user and enables row-level security. No service-role key is used in the browser.
3. In project settings copy the HTTPS project URL and **publishable key** (starts with `sb_publishable_`). Never use a secret/service-role key.
4. The Vercel integration's `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are supported directly. Alternatively set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. The complete integration pair takes precedence. Make sure the variables are enabled for Production, then redeploy. Locally copy `.env.example` to `.env.local` and fill both values. Run npm install and npm run dev.
5. In Supabase Authentication URL Configuration, set Site URL to the deployed HTTPS URL and allow the deployed origin (and http://localhost:5173/ for local development). Enable email/password signup and confirmation. Configure SMTP for reliable production signup email.
6. Open the tracker. With Supabase configured, a dedicated login screen appears. Create an account, verify email and sign in. Password recovery returns to the same origin and prompts for a new password. Continue as guest is optional; use Account & backup to sign in later. On a new account you can explicitly copy guest progress. Existing cloud progress loads automatically.

Local saves queue cloud synchronization. Revision-based conditional updates detect conflicts; use Account & backup to choose the cloud or device copy after exporting backups. This is snapshot synchronization, not field-level merging or real-time collaboration. Avoid simultaneous editing in multiple tabs. Unsynced account data is cached separately from guest data; use the same account and origin to recover it. Sign out on shared devices; local account cache remains on that device. Configuration is public by design, protected by Supabase RLS. No deployment or database is provisioned automatically.

## Study stopwatch and countdown

Open Study time to start a stopwatch or a 1–1440 minute countdown (default 25 minutes). Select an optional subject and topic; pause/resume as needed. Finish and explicitly save to add the elapsed study time to the dashboard, heatmap and reports. Timed sessions preserve elapsed whole seconds; the legacy minutes field is retained for compatibility. Editing a timed session manually replaces its duration with the entered whole minutes. Active clocks are saved per account and browser and survive navigation, reload and closing/reopening the tab. Elapsed time uses wall-clock timestamps, so it includes time while the tab is closed if not paused; countdowns stop at the target and stopwatches cap at 24 hours. Sessions are assigned to the IST date on which they started. Active clocks do not sync between devices; saved sessions do. No background alarm is guaranteed while the browser is closed.
