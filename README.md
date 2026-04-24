# CognoPrep

Interactive, agent-guided preparation for Microsoft certification exams — in the
spirit of boot.dev / DataCamp. This repository is the Stage-1 MVP: a clickable
Next.js 15 app with a seeded AZ-900 curriculum. Content is sourced from the
structure of official Microsoft Learn study guides only. **No braindump
content** — see `.github/copilot-instructions.md` for the legal context.

## Stack

- **Frontend + API**: Next.js 15 (App Router, TypeScript, React 19)
- **Styling**: Tailwind CSS v4 + CognoPrep design tokens (see `src/app/globals.css`)
- **Database**: PostgreSQL 17 (via Docker)
- **ORM**: Prisma 5
- **Containerization**: Docker Compose for Postgres in dev; production `Dockerfile`
  + `--profile prod` compose service for Azure Container Apps parity.

## Prerequisites

- Node.js 20+ (tested on 22 / 25)
- Docker Desktop
- npm 10+

## First-time setup

```bash
# 1. Install dependencies
npm install

# 2. Copy the default env file
cp .env.example .env   # or: Copy-Item .env.example .env

# 3. Start Postgres in Docker
npm run db:up

# 4. Run the Prisma migration (creates tables)
npm run db:migrate -- --name init

# 5. Seed the AZ-900 content
npm run db:seed

# 6. Start the dev server
npm run dev
```

Then open <http://localhost:3000>.

## Everyday scripts

| Script              | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Next.js dev server with HMR                    |
| `npm run build`     | Production build (`output: standalone`)        |
| `npm run start`     | Run the production build locally               |
| `npm run lint`      | ESLint (Next.js config)                        |
| `npm run db:up`     | Start Postgres container                       |
| `npm run db:down`   | Stop Postgres container                        |
| `npm run db:migrate`| Create + apply a dev migration                 |
| `npm run db:seed`   | Reseed AZ-900 content                          |
| `npm run db:reset`  | Drop DB, reapply migrations, reseed            |

## Running everything in Docker (prod parity)

```bash
docker compose --profile prod up --build
```

This builds the app image and runs both Postgres and the Next.js server in
containers, matching what will run on Azure Container Apps later.

## Project layout

```
src/
  app/
    page.tsx                                 Landing page
    dashboard/page.tsx                       Exam picker
    exams/[slug]/page.tsx                    Exam detail + module list + progress path
    exams/[slug]/lessons/[lessonSlug]/...    Lesson reader
    exams/[slug]/quiz/page.tsx               Quiz + results
  components/                                TopNav, Button, Card, ProgressPath
  lib/
    prisma.ts                                Prisma client singleton
    actions.ts                               Server actions (progress, quiz submit)
    mockUser.ts                              Stage-1 mock-user ID (no auth yet)
prisma/
  schema.prisma                              Exam, Module, Lesson, Question, Choice, UserProgress, QuizAttempt
  seed.ts                                    AZ-900 content
docker-compose.yml                           Postgres + optional prod app service
Dockerfile                                   Production image (standalone output)
```

## Design

The UI is driven by tokens extracted from [`design/CognoPrep.html`](design/CognoPrep.html):

| Token              | Value     | Purpose           |
| ------------------ | --------- | ----------------- |
| `--color-bg`       | `#13141f` | App background    |
| `--color-surface`  | `#191a28` | Cards, nav        |
| `--color-surface-2`| `#2c2d40` | Elevated surfaces |
| `--color-text`     | `#e2e4f0` | Primary text      |
| `--color-muted`    | `#8b8fa8` | Secondary text    |
| `--color-accent`   | `#e8b84b` | Amber accent      |

Tokens are exposed to Tailwind via the `@theme inline { ... }` block in
`globals.css`, so you can write e.g. `bg-[color:var(--color-surface)]`.

## Roadmap (next stages)

Stage 2 — real quiz grading, richer progress tracking, AZ-104 + AI-900 content.
Stage 3 — auth (Microsoft Entra ID).
Stage 4 — Azure AI Foundry learning agent (quiz hints, content personalisation).
Stage 5 — labs (Bicep + GitHub Actions, auto-cleanup).
Stage 6 — gamification (XP, badges, streaks).
Stage 7 — deploy to Azure Container Apps.

See `C:/Users/<you>/.copilot/session-state/<session-id>/plan.md` during
development for the live plan.

## Legal

All content must derive from official Microsoft Learn and study-guide materials.
Braindump content is explicitly forbidden. See
[Microsoft Certification Exam Candidate Agreement](https://learn.microsoft.com/credentials/support/certification-exam-candidate-agreement).
