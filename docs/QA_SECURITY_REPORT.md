# TaskClaw QA + Security Report

## Date

2026-05-06

## QA Status

Build verification after QA fixes:

```bash
npm run lint
npm run build
```

Result: passed.

## Acceptance Criteria Check

Passed:
- Manual task creation exists.
- Natural-language task creation exists.
- Tasks are stored in local SQLite via Prisma.
- Task fields include title, description, category, priority, status, due date, reminder, source text, timestamps.
- Task status can be updated.
- Tasks can be deleted.
- Dashboard shows pending, due today, overdue, high-priority counts.
- Task list supports search and filters.
- Daily summary page exists.
- Weekly productivity report page exists.
- API routes exist for task CRUD, parsing, and reports.

Partial / MVP-level:
- Natural-language parsing is rule-based, not full AI. Good enough for local MVP, but needs more test cases.
- Reminders are app-visible only; no push/cron reminders yet.
- No authentication, intentionally deferred for localhost MVP.

## Issues Found and Fixed During QA

### Medium — API contract issue

Issue level: Integration/API contract issue

`POST /api/tasks/parse` was creating a task instead of only returning parsed task data. This could surprise users and create duplicate tasks.

Fix applied:
- Updated `/api/tasks/parse` to only parse and return structured fields.

### Low — API consistency issue

Issue level: Backend code issue

`GET /api/tasks` had drifted from planned filters and returned only all tasks.

Fix applied:
- Restored query filter support for status, priority, category, search, and due filters.

## Vulnerability Findings

### Critical

None found.

### High

None found.

### Medium

1. Dependency audit reports 5 moderate vulnerabilities.

Issue level: Dependency/package issue

Affected chain:
- `next` via bundled `postcss` advisory GHSA-qx2v-qp2m-jg93
- `prisma` via `@prisma/dev` / `@hono/node-server` advisory GHSA-92pp-h63x-v22m

Status:
- `npm audit fix --package-lock-only` did not resolve them.
- `npm audit fix --force` would downgrade/break major packages (`next@9.3.3`, `prisma@6.19.3`), so it was not run.

Recommendation:
- Keep local-only for now.
- Upgrade Next/Prisma when patched versions are available instead of forcing a breaking downgrade.

2. No authentication on API routes.

Issue level: Authentication/authorization issue

Impact:
- Acceptable for localhost MVP.
- Risky if exposed on LAN/public internet because anyone with access could create/delete tasks.

Recommendation:
- Start server bound to localhost only.
- Add auth before any public/team use.

3. Delete action has no confirmation/undo.

Issue level: Product requirement + data safety issue

Impact:
- User can delete tasks permanently.

Recommendation:
- Before demo, either add browser confirmation or soft delete/archive.

### Low

1. Input validation is basic.

Issue level: Backend code issue

Recommendation:
- Add stricter validation for date values, priority/status enums, and max title/description length.

2. Natural-language parser confidence is basic.

Issue level: Product requirement issue

Recommendation:
- Add examples/tests for tomorrow, today, Friday, next week, explicit dates, and times.

## Localhost Safety Recommendation

When starting the app, use localhost only:

```bash
npm run dev -- --hostname 127.0.0.1
```

Avoid public/network exposure until auth and CSRF/data-safety protections are added.

## Final QA Decision

Local MVP is safe enough for localhost testing.

Do not expose publicly yet.
