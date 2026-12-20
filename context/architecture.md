# Architecture

## Stack

- TypeScript with strict compiler configuration in `tsconfig.json` and `tsconfig.server.json`.
- Vite builds the browser client.
- The browser UI is vanilla TypeScript/DOM rendering; it is not React or Flutter.
- `server/index.ts` is a Node HTTP API and static-serving entry point.
- PostgreSQL is accessed with `pg`; Neon supplies the database through `DATABASE_URL`.
- `api/[...path].js` is the Vercel serverless adapter.
- Optional S3-compatible media support is in the server/storage-related code and environment configuration.

## Modules

- `src/main.ts`: route selection, client state, rendering, API calls, customer flows, admin flows, invoice UI, and event binding.
- `src/products.ts`: product types and catalog defaults used by the client.
- `src/admin/insights.ts` and `src/admin/insights.css`: developer insights screens and styles.
- `src/style.css` and `src/hig.css`: storefront/admin styling and Apple-HIG-inspired layout refinements.
- `server/index.ts`: HTTP routing, authentication/session checks, order/product APIs, admin APIs, exports, and operational endpoints.
- The developer Deployment screen reads non-secret provider metadata from server environment variables; credentials and customer data are never returned.
- `server/setup.ts`: database setup/seed entry point.
- `server/verify-mvp.ts`: signup-to-order/admin-confirmation verification script.
- `server/social.ts`: optional TikTok OAuth integration; `server/telegram.ts` verifies Telegram Mini App login data.
- `migrations/001_shop.sql`: relational schema.

## Data flow

1. The browser calls relative `/api` endpoints through the `api()` helper in `src/main.ts`.
2. The Node API authenticates the request using customer or staff session cookies where required.
3. Server routes read/write PostgreSQL through `pg` and return JSON or CSV.
4. Product and order rows are joined into client-facing objects; the client renders HTML and binds event handlers.
5. Invoice cards are rendered in the browser. Download creates an HTML blob containing order details and a QR image URL.
6. Developer insights query application events/metrics and combine them with documented Neon Free plan reference values.

## Boundaries

- Database schema changes belong in migrations and must remain compatible with server queries.
- Secrets belong in ignored environment files or deployment environment variables; they must not enter client bundles.
- The browser is not a trusted authorization boundary. Protected mutations must remain guarded by server-side session checks.
- Direct Google Sheets synchronization, payment providers, messaging providers, and load-test infrastructure are not currently integrated.
