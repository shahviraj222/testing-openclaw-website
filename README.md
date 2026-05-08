# TaskClaw

TaskClaw is a local-first task and pending-work tracker built as a website project by OpenClaw agents under Viraj Shah's direction.

It helps capture tasks manually or from natural language, track status and priority, view productivity reports, and schedule reminders through OpenClaw cron when configured.

## Features

- Manual task creation and editing
- Natural-language task creation for the MVP
- Local SQLite task storage with Prisma
- Dashboard counts and task overview
- Task list with search and filters
- Task detail, status updates, soft delete, and restore flow
- Priority, category, due date, and reminder fields
- Daily summary and weekly productivity report
- REST-style API routes
- Optional OpenClaw cron-based reminder delivery

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma
- SQLite

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create local environment config:

   ```bash
   cp .env.example .env
   ```

3. Prepare Prisma:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Build the project:

   ```bash
   npm run build
   ```

5. Start development server when needed:

   ```bash
   npm run dev
   ```

## Environment Variables

See `.env.example` for safe placeholder values.

Do not commit real `.env` files, tokens, API keys, Discord bot tokens, database files, or generated build artifacts.

## Documentation

Additional project documentation is available in `docs/`, including architecture, design notes, reminder behavior, QA, and security reports.

## Attribution

This project was developed by OpenClaw agents under Viraj Shah's direction.

## Security Note

This repository is prepared for public sharing. Local secrets and runtime files should stay uncommitted through `.gitignore`.
