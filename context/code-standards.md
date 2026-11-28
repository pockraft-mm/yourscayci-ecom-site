# Code standards

## Existing conventions

- Use TypeScript and preserve the compiler checks in `npm run check`.
- Use two-space indentation in newly formatted multi-line code and semicolons where the surrounding file uses them.
- Use PascalCase for component-like page/module names, camelCase for functions and client fields, and snake_case for PostgreSQL columns.
- Keep server/database logic in `server/` and migrations; keep route UI and browser behavior in `src/`.
- Escape user-controlled values before inserting them into generated HTML with the existing `esc()` pattern or an equivalent safe helper.
- Use the existing `api()` wrapper for browser API calls so credentials and error handling remain consistent.
- Keep secrets, database URLs, session keys, and customer data out of source control.

## Validation

Supported scripts are defined in `package.json`: `npm run check`, `npm run build`, `npm run db:setup`, `npm run verify:mvp`, and `npm run dev`. There is currently no test runner script and no verified `tests/` directory.

## Change discipline

Prefer small feature-local changes. Update migrations for persistent schema changes, keep server authorization explicit, and update affected context files in the same task. Run the relevant checks before reporting completion.
