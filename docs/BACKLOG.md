# CognoPrep Backlog

Living backlog for the CognoPrep exam learning platform. Update status inline as work progresses.

**Status legend:** ☐ todo · ◐ in progress · ☑ done · ⊘ blocked

**Last updated:** 2026-04-24

---

## Stage 1 — MVP scaffold ☑

The clickable product with static AZ-900 content running locally against Docker Postgres.

- [x] Scaffold Next.js 15 app (App Router, TS, Tailwind v4)
- [x] Apply CognoPrep dark + amber design tokens
- [x] Prisma schema + initial migration (Exam, Module, Lesson, Question, Choice, UserProgress, QuizAttempt, User)
- [x] AZ-900 seed (5 modules, lessons, MCQs — original summaries)
- [x] Pages: landing, dashboard, exam detail, lesson reader, quiz (picker/form/result)
- [x] Server actions: `completeLesson`, `submitQuiz` (server-authoritative grading)
- [x] Mock user (no auth) for Stage 1
- [x] Docker Compose (Postgres always; app under `prod` profile) + production Dockerfile
- [x] README + initial commit

---

## Stage 2 — Content depth & study UX

Goal: richer learning experience on the existing AZ-900 skeleton before adding agents or auth.

### Content
- [ ] Flesh out all 5 AZ-900 modules with full lesson bodies (original summaries only, citing Microsoft Learn)
- [ ] Expand MCQ pool to 10–15 questions per module
- [ ] Add question types beyond single-MCQ: multi-select, true/false
- [ ] Content review checklist (no braindump content, cites official sources)
- [ ] Markdown → HTML pipeline for lesson bodies (so authors don't write raw HTML)

### Study UX
- [ ] "Resume where you left off" on dashboard (last incomplete lesson per exam)
- [ ] Per-module progress bars on exam detail page
- [ ] Keyboard shortcuts in lessons (← → to navigate, `c` to complete)
- [ ] Quiz: show per-question feedback after submit (correct answer + explanation field)
- [ ] Add `explanation` field to `Question` model + migration
- [ ] Review mode: re-take only previously-wrong questions
- [ ] Quiz attempt history on exam detail page

### Quality
- [ ] Replace `dangerouslySetInnerHTML` with sanitized Markdown renderer (DOMPurify or react-markdown)
- [ ] Unit tests for `submitQuiz` grading (Vitest)
- [ ] Playwright smoke tests for the 5 pages
- [ ] GitHub Actions: lint + build + test on PR
- [ ] Dependabot config for npm + GitHub Actions
- [ ] `.env` validation at startup with Zod

---

## Stage 3 — Authentication & real users

- [ ] Choose auth provider (Entra ID / NextAuth with Entra)
- [ ] User model migration: drop mock-user hardcoding, add email/oid
- [ ] Login / logout UI in `TopNav`
- [ ] Route protection middleware (`/dashboard`, `/exams/*`)
- [ ] Per-user progress isolation (query by session user id)
- [ ] Session cookies: httpOnly + Secure + SameSite=Lax
- [ ] Rate limiting on auth endpoints
- [ ] Account deletion + data export (GDPR readiness)

---

## Stage 4 — Learning agent (Azure AI Foundry)

- [ ] Design agent interactions (hints during quiz, explain-this-lesson, recommend next topic)
- [ ] Provision Foundry project + model deployment (infra as Bicep)
- [ ] Server-side agent proxy (never expose keys to client)
- [ ] Agent chat UI panel in lesson reader
- [ ] "Ask for a hint" button in interactive quiz mode (topic quizzes only — not final exam)
- [ ] Prompt-injection hardening (treat user input as untrusted; validate agent output against schema before rendering)
- [ ] Cost tracking + per-user token budget

---

## Stage 5 — Content generation pipeline

- [ ] Ingest official study guide + Microsoft Learn module list (URL allowlist)
- [ ] Generator agent: produces lesson summaries, quiz items, lab briefs
- [ ] Human-in-the-loop review UI for generated content
- [ ] Content versioning in DB (draft / published)
- [ ] Admin pages: create/edit/publish content
- [ ] Seed additional exams: AZ-104, AI-102 (AI-900 as easier follow-on)

---

## Stage 6 — Hands-on labs

- [ ] Lab model in Prisma (steps, verification criteria, cleanup script)
- [ ] Bicep template library (CAF + Well-Architected aligned)
- [ ] Lab dispatch via GitHub Actions (per-user ephemeral RG)
- [ ] Grading agent: verifies lab outcome via Azure Resource Graph queries
- [ ] Lab cleanup job (auto-delete RG after N hours)
- [ ] Lab cost guardrails (budget alerts, SKU allowlist)
- [ ] Lab UI: step-by-step panel + embedded terminal/portal links

---

## Stage 7 — Final exam simulation

- [ ] Timed exam mode (no agent assistance, countdown timer)
- [ ] Full question mix (MCQ + case study + drag-drop)
- [ ] Exam blueprint weighting (% per skill area from official study guide)
- [ ] Post-exam detailed report (strengths, gaps, recommended modules to revisit)
- [ ] Readiness score algorithm

---

## Stage 8 — Gamification

- [ ] XP / level system on `User`
- [ ] Badges (first lesson, first perfect quiz, exam passed, streak)
- [ ] Daily streaks with grace day
- [ ] Leaderboard (opt-in)
- [ ] Profile page

---

## Stage 9 — Production deployment (Azure Container Apps)

- [ ] Bicep for ACA env + Postgres Flexible Server + Key Vault + Log Analytics
- [ ] GitHub Actions: build → push to ACR → deploy to ACA (OIDC, no secrets)
- [ ] Managed identity for DB + Foundry access
- [ ] HTTPS + custom domain + HSTS preload
- [ ] Helmet-equivalent security headers in Next.js middleware (CSP with nonce, HSTS, X-Frame-Options, etc.)
- [ ] Application Insights for traces + logs + alerts
- [ ] Backup/restore runbook for Postgres
- [ ] Load test (Azure Load Testing) before go-live

---

## Cross-cutting / tech debt

- [ ] Prisma major upgrade (5 → 7) after Stage 2 stabilizes
- [ ] Structured logging (pino) with correlation IDs
- [ ] Accessibility pass (WCAG AA): focus rings, color contrast, screen-reader labels
- [ ] i18n scaffolding (not required for MVP — English only)
- [ ] Error boundary + friendly 404 / 500 pages
- [ ] Observability: security event logging (auth failures, rate limits, quiz tampering attempts)

---

## Ideas / parking lot

- Study groups (shared progress with friends)
- Spaced-repetition flashcards generated from quiz items
- Mobile wrapper (PWA first, native later)
- Voice mode for lessons (read-aloud via Azure Speech)
- Offline lesson caching
