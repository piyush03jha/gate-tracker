# GATE Tracker

A responsive, private-by-default personal GATE study tracker. Preloaded with the supplied GATE CS & IT syllabus (12 subjects, 59 topics), including separate C Programming and Data Structures and only the first three Engineering Mathematics topics. New browser profiles start with this syllabus; existing users can choose **Subjects → Load GATE CS syllabus** to add missing topics without replacing their saved progress. All subjects and topics remain editable. PYQ targets start unset.

- Subjects: theory completion, PYQ target/solved counts, topic test completion derived from test history, subject and mixed test counts.
- Daily planner: date-specific targets and actual quantities, completion rate, notes and optional subject/topic links. Copy remaining work to another day without changing history.
- Tests: topic, subject, mixed (two or more subjects), full mock; scores, total marks, correct/wrong/skipped questions and notes.
- Analytics: normalized scores, latest/best/average, change versus previous test of the same type, subject readiness and seven-day target completion.
- Backup: export and restore JSON. Data is stored locally in the browser, per site origin; no login, server or cross-device sync. Clearing site storage can erase data. Export backups regularly.

## Local development

Requires Node.js 20+ (no npm dependencies).

```sh
npm run dev
npm test
npm run build
```

Open http://localhost:5173.

## Vercel

Import this repository from GitHub in Vercel. Use Other as the framework preset, repository root as root directory, `npm run build` as build command, and `public` as output directory. No environment variables are needed. Deploy main. Browser data is specific to the deployment domain and browser profile.

## Tracking definitions

A topic is ready when theory is marked complete, a positive PYQ target has been reached, and at least one topic test is recorded. PYQ counts and planner actuals are independently entered; logging a test automatically updates test coverage but does not silently change daily goals. Scores are entered after any negative marking and comparisons use percentage points. Scores of different tests are not necessarily comparable in difficulty. All daily dates use India Standard Time.

## Preparation tools

Revision schedules automatically start when theory is completed (including previously completed topics on upgrade). Recall intervals are 1, 3, 7, 14, 30, 60 and 90 days. Weak topics use the latest three topic-test percentages (below 60%) and unresolved mistakes. Study time is manually logged, and reports cover rolling 7 or 30 days. Exam and syllabus dates are user-defined; no unverified exam date is hardcoded. Older backups are accepted and upgraded in memory.
