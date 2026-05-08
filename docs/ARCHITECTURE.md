# TaskClaw MVP Architecture

## Goal

Build TaskClaw as a practical local-first productivity app that can run on localhost with a local database.

## MVP Scope

Included now:
- Manual task creation
- Natural-language task creation
- Basic due-date extraction
- Basic priority/category detection
- Task list, filters, search
- Status updates: pending, in progress, completed, blocked
- Delete task
- Dashboard summaries: pending, due today, overdue, high priority
- Daily summary
- Weekly productivity report
- Reminder visibility inside app

Deferred:
- Authentication
- Team workspace
- external calendar/email/WhatsApp reminders
- voice input
- mobile app
- advanced analytics

## Recommended Stack

Local MVP stack:
- Frontend + backend: Next.js app with App Router
- Language: TypeScript
- Styling: Tailwind CSS
- UI components: simple custom components first; shadcn/ui optional later
- Local database: SQLite
- ORM: Prisma
- Date utilities: date-fns
- Natural-language parsing: local rule-based parser for MVP, optional AI/provider integration later

Why this stack:
- Runs on localhost easily
- SQLite is local, simple, and portable
- Next.js gives frontend and API routes in one project
- Prisma gives clear schema and migrations
- Rule-based NLP avoids external AI dependency for the first local test

## High-Level System

```text
Browser UI
  ↓
Next.js Pages / Components
  ↓
Server Actions or API Routes
  ↓
Task Service
  ├── Task CRUD
  ├── Natural Language Parser
  ├── Priority/Category Detector
  ├── Reminder Calculator
  └── Report Generator
  ↓
Prisma ORM
  ↓
SQLite local database
```

## Main Modules

### UI

- Dashboard
- Add Task
- Task List
- Task Detail/Edit
- Reports

### Backend / Services

- `taskService`: create, update, delete, list, filter
- `nlpTaskParser`: converts natural text into structured task fields
- `priorityDetector`: low/medium/high suggestion
- `categoryDetector`: Work, Study, Personal, Finance, Health, Other
- `reportService`: daily summary and weekly report
- `reminderService`: calculates reminder time and reminder status

## Localhost Flow

1. User runs app locally.
2. App creates/uses SQLite database file.
3. User adds task manually or naturally.
4. Server validates and stores task.
5. Dashboard and reports query SQLite.
6. Reminders are shown in the UI for MVP.

## Reminder Strategy for MVP

For first local version, reminders are app-visible instead of external push messages.

Reminder states:
- Upcoming reminder
- Due soon
- Overdue
- Daily repeat reminder flag

Later, this can connect to OpenClaw cron, email, WhatsApp, Discord, or desktop notifications.

## Security / Privacy

- No external data sharing in MVP.
- No auth in MVP because localhost single-user app.
- Keep database local.
- Do not store secrets in source code.

## Agent Execution Model

- Leo owns final context and approval gate.
- Reo manages dispatch and active model budget.
- Product/Nova defines scope and acceptance criteria.
- Architect/Atlas designs schema/API if available; if Atlas model fails, Leo covers architecture.
- Forge coordinates implementation.
- PixelFE builds UI.
- CoreBE builds services/API/database.
- Scout tests MVP acceptance criteria.
