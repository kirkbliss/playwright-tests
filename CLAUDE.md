# CLAUDE.md — Playwright Web UI Test Suite

> Persistent project context for Claude Code. Read at the start of every session.
> This file is the single source of truth for what we're building and why.
> My cross-project rules live in `~/.claude/CLAUDE.md` and apply here.

## Owner / status
- Owner: Kirk Bliss (`kirkbliss`)
- Status: **Active.** This is the browser-app testing counterpart to `../playwright-api-test-framework` (which is API-only). This repo demonstrates web UI testing; that repo demonstrates API testing. Don't blur the two.

## Project purpose
End-to-end browser test suite built with Playwright + TypeScript, testing a small local Express app (`local-app/`) that I control. It exists to demonstrate hands-on web UI test automation: Page Object Model design, auth flows, and a self-contained app-under-test so the suite runs anywhere with no external dependencies.

**Hard rule:** the Ownership rule in `~/.claude/CLAUDE.md` applies — I must be able to explain every line live.

## Tech stack — fixed decisions (do not substitute without asking me first)
- **Language:** TypeScript
- **Framework/runner:** Playwright Test — two projects: `web` (Desktop Chrome) and `api` (request context, no browser)
- **App under test:** `local-app/` — Express 5 + EJS + express-session + bcryptjs, started automatically by Playwright's `webServer` on `http://localhost:3000`
- **Runtime:** Node.js LTS, developed in Ubuntu (WSL)

## Repo layout (actual)
```
tests/web/           Browser UI specs (project: web)
tests/api/           API specs via request fixture (project: api)
pages/               Page Object Models — one class per page (login, dashboard, example)
fixtures/            Shared test fixtures — currently EMPTY; add here when tests need shared setup
utils/env.ts         Central env access: BASE_URL (:3000) and API_BASE_URL (:8080)
local-app/           The app under test: src/server.ts, routes/, views/, data/users.json, scripts/seed.ts
playwright.config.ts webServer auto-start + web/api project split
```

## Things you must know before writing tests
- **Playwright starts `local-app` for you** (`webServer` in config) — never tell me to start the server manually before `npm test`, and reuse of an already-running server is on outside CI.
- **Seeded test users** live in `local-app/data/users.json` via `npm run seed` (in `local-app/`): `admin` / `admin123` and `testuser` / `password123`. These are local demo credentials, not secrets.
- **Locator preference** (matches existing POMs): `getByTestId` first, CSS id selectors where test ids don't exist yet. If you need a new hook, add a `data-testid` to the view rather than writing a brittle CSS/XPath selector.
- No `slowMo` in permanent config (removed 2026-07-16 — it added 3s to every action). Use `npm run test:headed` and `page.pause()` for debugging instead.

## Conventions
- **Page Object Model for all UI tests**: locators live in `pages/*.page.ts` as `readonly Locator` fields set in the constructor; specs never write locators inline. Actions are methods (`goto()`, `login(u, p)`).
- Specs import page classes and read as user behavior: arrange/act/assert, descriptive names stating the behavior ("valid login redirects to dashboard and shows welcome message").
- New UI test → spec in `tests/web/` + page object in `pages/` if the page doesn't have one. New API test → `tests/api/`. Shared setup (auth state, test data) → a fixture in `fixtures/`.
- Assert on user-visible outcomes (URL, visible text) — not on implementation details.
- Tests must be independent: no reliance on execution order or state left by another test.

## Roadmap (basic — expand as I direct)
- [ ] Build out `fixtures/` with an authenticated-session fixture so specs stop logging in through the UI when login isn't the behavior under test
- [ ] Broaden coverage of `local-app` (dashboard behaviors, session expiry, negative paths)
- Anything beyond this: ask before starting.

## Definition of done — run before calling ANY work finished
1. `npx tsc --noEmit` — zero TypeScript errors.
2. `npm test` — the full suite passes (web + api projects), not just the new spec.
3. New behavior has a test, including at least one negative path where the feature can fail.
4. UI changes to `local-app` keep existing `data-testid` hooks working.
5. Everything in the global rules (`~/.claude/CLAUDE.md`): explainability, honest test reporting, no unsolicited tooling.
