# Repository Guidelines

Before coding, read `context/ai-workflow-rules.md` and then the context files relevant to the task. After each implementation task, inspect the final diff, run relevant checks, and update only the affected context files in the same task and commit.

## Project Structure & Module Organization

This repository is the YoursCayCi e-commerce project. The Markdown files in `context/` describe verified implementation; inspect source and configuration before making claims.

- `src/` — customer-facing storefront and reusable UI components.
- `src/main.ts` — customer, admin, and developer route rendering plus browser behavior.
- `src/products.ts` — product types and catalog defaults.
- `src/admin/` — developer insights UI and styles.
- `src/style.css` and `src/hig.css` — storefront and admin styling.
- `server/` — Node HTTP API, setup, verification, and optional social integrations.
- `migrations/` — PostgreSQL schema and migrations.
- `api/` — Vercel API adapter.
- `context/` — project context, decisions, progress, UI rules, and AI workflow instructions.

Keep feature-specific components close to their page or feature; keep shared primitives in a clearly named common directory.

## Build, Test, and Development Commands

Use only scripts that exist in `package.json`: `npm run dev`, `npm run check`, `npm run build`, `npm run db:setup`, and `npm run verify:mvp`. There is currently no lint script, test script, or verified `tests/` directory.

## Coding Style & Naming Conventions

Use two spaces for indentation, semicolons where the surrounding code uses them, and TypeScript compiler checks as the current source of truth. Use PascalCase for component-like modules, camelCase for functions/client fields, and snake_case for database fields/tables. Keep server/database logic in `server/` and migrations.

## Testing Guidelines

Add tests alongside new behavior when a test runner is introduced. At minimum cover checkout totals, authentication boundaries, order transitions, invoice behavior, and API error states. Until then, label automated coverage as unverified and run the available TypeScript/build/MVP verification commands.

## Commit & Pull Request Guidelines

The checkout has no readable commit history yet, so use imperative, concise subjects such as `Add product detail route` or `Fix cart total calculation`. Keep commits focused. Pull requests should explain the user-facing change, list validation commands, link the relevant task or specification, and include screenshots or a short recording for storefront/admin UI changes. Call out schema or environment-variable changes explicitly.

## Security & Configuration

Never commit passwords, API keys, tokens, or production customer data. Store local secrets in ignored environment files, validate authentication and authorization on the server, and treat product/customer/order data as sensitive. Database migrations must preserve documented relationships and constraints. Never claim production behavior or capacity without evidence.
