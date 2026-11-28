# AI workflow rules

## Before changing code

Read this file first, then read only the task-relevant context files:

| Task | Required context |
| --- | --- |
| Any implementation | `project-overview.md`, `current-state.md`, `architecture.md`, `code-standards.md`, `progress-tracker.md` |
| Storefront or admin UI | `ui-context.md`, `current-state.md`, `architecture.md` |
| API, database, auth, or integration | `architecture.md`, `current-state.md`, `decision-log.md`, `code-standards.md` |
| Performance, deployment, or Neon | `architecture.md`, `current-state.md`, `progress-tracker.md`, `decision-log.md` |
| Documentation/status only | `current-state.md`, `progress-tracker.md`, `decision-log.md` |

## Evidence rules

- Inspect the current source, configuration, migrations, scripts, tests, and existing documentation before making claims.
- Keep intended features separate from implemented behavior.
- Use **unverified** for facts that require production access, provider metrics, or a test that was not run.
- Do not infer a maximum capacity from a plan allowance or a local build.
- Do not copy product details, framework rules, or terminology from external context repositories.

## After each implementation task

1. Review the final diff and run the relevant checks.
2. Record actual behavior in `current-state.md`.
3. Record completed work and remaining work in `progress-tracker.md`.
4. Add a `decision-log.md` entry only for a lasting architectural, product, or operational choice.
5. Update `ui-context.md` only when UI rules or reusable UI patterns changed.
6. Update only the context files affected by the task, and include those documentation changes in the same commit as code changes.
7. In the final response, name the context files updated and the verification performed.
