# Project overview

## Product

Yours CayCi is an e-commerce MVP for selling stockings to customers in Myanmar. The repository contains a customer storefront, customer accounts and orders, an admin order/product interface, and a developer insights area.

## Users

- Customers browse products, choose variants, maintain delivery details, place orders, view order status, and request cancellation.
- Admin operators manage products and images, review orders, change order status, reject or cancel with a reason, and open invoice information.
- Developer or operations users inspect application usage, capacity indicators, maintenance mode, storefront preview, and event/error logs.

## Terminology

- **Tone**: the product's internal stable identifier, such as a color name.
- **Variant**: a selectable product fit/size and price combination.
- **Order**: a customer purchase containing customer details, items, total, status, and timestamps.
- **Admin**: the protected `/admin` application area.
- **Insights**: the protected `/developer` monitoring area.

## Scope

Implemented scope includes catalog browsing, product details, cart, checkout, customer accounts, delivery profiles, order status, cancellation requests, admin product/order management, invoice card/download, order CSV export, and developer insights.

Payments, delivery fulfillment, inventory accounting, notifications, direct Google Sheets synchronization, measured capacity guarantees, and automated production operations are not part of the verified implementation.

## Product planning

The production Developer Insights dashboard PRD is available at [`docs/PRD.html`](../docs/PRD.html). Supporting planning notes are in [`docs/vision.md`](../docs/vision.md), [`docs/roadmap.md`](../docs/roadmap.md), and the remaining files in `docs/`.
