# Decision log

## 2026-12-20 — Reuse customer accounts for admin view

The Customers tab reads `customer_accounts` through an admin protected endpoint. Manual orders can be entered for people without an account, so their order has no account ID; this avoids creating login accounts without customer consent.

## 2026-11-28 — Neon/Postgres remains the source of truth

The application uses Neon PostgreSQL through `pg` and `DATABASE_URL`. This keeps products, accounts, orders, sessions, and operational data server-controlled. Consequence: schema changes require migrations and deployment configuration.

## 2026-11-28 — Keep the client as a Vite TypeScript/DOM application

The existing implementation renders through `src/main.ts` without React or Flutter. Future changes should fit this architecture unless a migration is explicitly planned. Consequence: route/UI changes use existing render and bind patterns.

## 2026-12-20 — Keep Telegram Mini App login only

Customers opening the storefront from Telegram may authenticate through the Mini App data flow. Separate Telegram OAuth sign-in was removed to avoid maintaining two Telegram login paths.

## 2026-11-28 — Spreadsheet export is CSV compatibility

Admin order export produces CSV that can be imported by Google Sheets. A direct Sheets API integration was not added because no connected Sheets credential or sync contract is present. Consequence: live synchronization remains future work.

## 2026-11-28 — Invoice is a browser card plus downloadable HTML

Admins need a readable order card with a QR link and a downloadable artifact. The current implementation generates both in the browser. Consequence: QR generation and downloaded markup depend on browser behavior and the external QR image service.

## 2026-11-28 — Insights show plan reference limits separately from measurements

The dashboard uses Neon Free plan reference values and application observations; it does not claim a hard capacity limit. Consequence: production capacity must be established with provider metrics and load testing.

## 2026-11-28 — Order controls use a frozen top/filter layout

Order tabs and refresh remain in the top menu while date/city/product filters remain visible as the table scrolls. Consequence: future table changes must preserve the isolated scroll container and sticky controls.

## 2026-12-21 — Production overview uses application health signals

The developer Overview now reads a protected `/api/developer/health` endpoint for database latency and availability, request and error counts, customer activity, orders, storage, connections, maintenance state, environment, and logging mode. The dashboard presents these as operational signals and keeps external uptime, provider billing, and deployment history outside the current implementation until their data sources are connected.

Consequence: the screen is useful for application-level diagnosis while production availability and provider-level capacity remain unverified.
