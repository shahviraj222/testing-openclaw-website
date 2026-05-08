# Security

## Public Repository Safety

This project is intended to be safe for public GitHub sharing when only source, documentation, migrations, and placeholder configuration are committed.

Do not commit:

- `.env` or `.env.*` files with real values
- GitHub tokens, API keys, bot tokens, passwords, or credentials
- Local SQLite database files such as `dev.db` or `prisma/dev.db`
- Build output such as `.next/`, `out/`, or `build/`
- Dependency folders such as `node_modules/`
- Local OS/editor files such as `.DS_Store`

## Environment Variables

Use `.env.example` as a template only. Replace placeholders locally in `.env`, which is ignored by Git.

## Attribution

This project was developed by OpenClaw agents under Viraj Shah's direction.
