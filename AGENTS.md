# Karwińska Olimpiada - AI Agent Guidelines

This document defines the engineering workflow and coding standards for AI agents working in this repository.

> **Design guidelines are split into two companion files — read both before creating or editing UI:**
> - [DESIGN_PRINCIPLES.md](./DESIGN_PRINCIPLES.md) — general principles of good application design (copy, UI minimalism, layout, behavior, consistency).
> - [DESIGN_KKOL.md](./DESIGN_KKOL.md) — design rules specific to Karwińska Olimpiada (shared UI components, flat styling tokens, borders, border radius, modal behavior, typography overrides).

## 1. Backend Testing (TDD) and Documentation
When editing, modifying, or creating any backend file (e.g. API endpoints in `pages/api/` or helpers in `lib/`), always follow these steps:

1. **Write or update rigorous unit tests FIRST (before writing or modifying implementation code).**
   - **Mandatory TDD:** *"If you must test a system in isolation, first write down all the ways it could fail, then write the code."* Writing tests after the fact defeats the purpose of validation.
   - Tests live in `__tests__/api/` (or `__tests__/lib/` for backend libraries).
   - Use `vitest` and `node-mocks-http` to simulate requests.
   - Mock database queries with `vi.hoisted` + `vi.mock('../../db.js')`.
   - Cover edge cases: invalid data, missing permissions, auth failures, and validation errors.
   - **After any backend change, run `npx vitest run` to verify backend integrity.** Do **not** run Vitest for frontend-only or styling changes where no backend files were modified.
2. **Create or update Swagger (JSDoc) documentation** at the top of every modified endpoint file (`/** @swagger ... */`). Ensure parameters, request bodies, and all returned status codes are accurately documented.

## 2. Database Structure & Local Seeding
- `types/db.ts` provides a TypeScript preview of database models, but does not capture exact constraints, foreign keys, or indexes.
- `db/schema.sql` contains the reconstructed idempotent PostgreSQL schema (all tables used by the API).
- `db/seed.mjs` seeds deterministic local dev data (including `kol2024`, `kol2025`, `kol2026`, `kol2027`, players, events, polls, GD levels, availability, and trivia):
  - `npm run db:seed` — ensures schema and inserts missing seed rows idempotently.
  - `npm run db:reset` — truncates all tables and re-seeds from scratch.

## 3. React File Length & Component Modularity
Keep React component files clean, focused, and easy to maintain:
- **Target (<150 lines):** Aim to keep React component files under 150 lines. Extract subcomponents, custom hooks, helper utilities, and constants into dedicated files.
- **Acceptable (150–300 lines):** Acceptable, but actively consider splitting out subcomponents, hooks, or pure helpers.
- **Strict Limit (>300 lines):** Treat exceeding 300 lines as a last resort. Whenever a file approaches or exceeds this limit, refactor and decompose it into smaller, focused modules.
