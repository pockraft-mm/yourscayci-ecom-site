# Current state

This file records behavior found in the current checkout. It is not a roadmap.

## Verified implementation

- The client is a Vite-built TypeScript application in `src/main.ts` with customer, admin, and developer route branches.
- Customer routes include shop, product detail, cart, login/signup, profile, and My Orders.
- Customers can create an account, save Myanmar delivery details, place orders, view statuses, request cancellation with a reason, and download an invoice HTML file containing a QR link.
- Admin authentication, product CRUD, product variants, image upload/cover controls, order tabs, date/city/product filters, status actions, reject/cancel reasons, and invoice-card rendering are implemented in the client and server.
- The admin sign-in screen includes a “Request reset” link back to the protected developer access screen.
- The admin console has an interactive Orders, Products, Reports, and Settings menu with white/lavender responsive styling.
- Admins can create manual orders with customer contact and delivery details; catalog prices and totals are calculated by the server. The Customers tab reads the existing customer account table, and Storefront preview displays the public shop without interactive controls.
- The manual order form is presented as a card, and the order list uses a compact operations layout with clearer row hierarchy and status controls.
- The manual order card opens as a large modal overlay with a dimmed transparent black backdrop.
- The modal header and body share one centered card width with consistent rounded corners.
- The modal uses one shared body wrapper for consistent alignment across desktop and mobile sizes.
- The modal header and body stack as one continuous card without a gap.
- The manual order close control shows only a cross icon while open. Product catalog cards show a preview image in a responsive two column grid.
- Product catalog cards are clickable modal triggers. Opening a product shows its editor in a centered card sized to 75% of the viewport over a dimmed transparent black backdrop. Clicking the backdrop or pressing Escape closes the editor.
- Admin Orders provides Pending, Confirmed, Rejected, and Cancelled views, defaults the date filter to today, and keeps City, Product, and Customer filters in a menu.
- Manual order creation opens from a compact Add order button, and the admin order tabs include All orders.
- The compact Add order control renders a single “+ Add order” label without a duplicated CSS plus. The All tab clears the date constraint and shows orders from every date; status tabs retain the current-day default. Add product detail opens in a centered floating form card over a transparent black backdrop; the catalog remains behind the modal.
- Admin order export is a CSV endpoint compatible with spreadsheet import. A direct Google Sheets API connection is not implemented.
- Developer insights provide overview, capacity, monthly usage, maintenance, storefront preview, event logs, and error logs using application data and configured plan constants.
- Developer Insights Overview now reads a protected health endpoint with database latency and availability, maintenance state, request volume, recorded error rate, active customers, orders today, database storage, connection usage, logging mode, environment, and a 12-month request/error chart.
- Developer Insights includes a Deployment screen showing safe hosting metadata such as environment, deployment URL and ID, branch, and commit SHA when provider variables are available.
- Admin password recovery now records a reset request without exposing the admin session, and Developer Insights includes an Admin password screen for setting a new 12–128 character passcode and revoking existing admin sessions.
- Products support an archived availability state. Archived products remain visible to operators with an availability control and badge, but are hidden from the customer catalog and product detail route.
- Telegram Mini App authentication remains available for users opening the storefront from Telegram; separate Telegram OAuth provider sign-in is not implemented.
- `migrations/001_shop.sql` defines products, variants, orders, order items, order requests, admin settings, customer accounts, sessions, and operational log tables.
- `npm run check` and `npm run build` pass in the current checkout. `npm run verify:mvp` exists but has not been run as part of this documentation task.
- Admin dark mode now initializes only from the saved appearance preference, and order rows have no hover styling in either theme.
- The admin sign-in view uses a full-viewport, theme-aware layout without the previous split background.
- The admin password-reset action matches the centered sign-in column width.
- Product create and edit modals now keep their headers visible in dark mode, use top-right close controls, and use a two-column create form layout.
- `docs/PRD.html` is an all-user product requirements document covering customer, admin operator, developer, and system workflows.
- Customer storefront uses a light frosted gradient background with a subtle reduced-motion-aware ambient animation and translucent surfaces.

## Mock, approximate, or incomplete behavior

- Neon Free limits shown in the insights UI are plan reference values, not a measured hard capacity for this application.
- Capacity and throughput values are based on available database/application observations; no production load test has established a safe maximum.
- The invoice QR uses the QR Server URL and points to a storefront order URL. QR image availability depends on that external service.
- “Export for Google Sheets” functionality is CSV export/import compatibility, not live sheet synchronization.
- Maintenance controls, storefront preview, and insights are implemented UI/API behavior, but their operational effect and production authorization have not been independently load-tested here.
- The Overview dashboard uses application and database signals. Provider billing, external uptime, deployment history, rollback controls, and alert delivery are not integrated.
- Payment processing, email/SMS notifications, inventory reservation, delivery integration, automated backups, and durable media lifecycle are incomplete.
- No `tests/` directory or `test` script is present in `package.json`; automated test coverage is therefore unverified.

## Unverified

- Production deployment health, current database contents, real traffic volume, and actual Neon billing usage.
- A maximum concurrent-user or request limit.
- End-to-end behavior against the production Vercel and Neon environments.
