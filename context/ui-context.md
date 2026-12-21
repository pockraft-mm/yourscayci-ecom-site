# UI context

## Current visual direction

The current interface uses a white, restrained Apple Human Interface-inspired style. Layouts use safe-area variables, rounded controls, light borders, clear grouping, and minimal helper text. The code uses spacing values around 4, 8, 12, 16, 20, and 32 pixels; this is a code convention, not a formal design-token package.

The customer storefront uses a light frosted gradient canvas, a translucent blurred header, softly translucent product cards, and a slow ambient background glow. The glow is disabled when reduced motion is requested. Admin dark mode remains scoped to admin screens.

Interactive controls are generally sized for comfortable touch use, with 44px minimum sizing applied in the HIG stylesheet where required. Responsive rules adapt the storefront and admin layout; the order table has an isolated scroll region while the order tabs and filter bar remain visible.

## Implemented patterns

- Storefront shell with header, navigation, cart indicator, mobile dock, product cards, product detail, and checkout sections.
- Admin sections with heading, cards, product editors, order tabs, frozen filter controls, status controls, and tables.
- Modal invoice card showing customer, phone, address, note when present, line items, total, QR image, thanks message, and download action.
- Developer insights sidebar, KPI cards, gauges, charts, maintenance controls, preview, and event/error tables.
- Developer insights includes a Deployment navigation screen with release metadata cards and a deployment details panel.
- Developer Insights Overview uses a green or amber production health banner, KPI cards, request/error trend charts, and a production checks panel for database, storefront, and request logging state.
- Admin console uses a white-and-lavender shadcn-inspired shell with active section navigation, icon buttons, elevated cards, and responsive mobile menu treatment.
- Admin navigation includes Customers and Storefront preview; the preview frame disables interaction, and the Orders section includes a collapsible manual order form.
- Orders use a compact shop operations list with a tabbed toolbar, filter controls, dense customer and item rows, and status actions. Manual orders use a card form with grouped customer details and item lines.
- Orders now use Pending, Confirmed, Rejected, and Cancelled tabs. The date selector is in the lower filter bar with today selected by default; City, Product, and Customer filters live in a three dot menu.
- The manual order entry is represented by a compact “+ Add order” control, and the Orders tabs include an All orders view.
- The compact Add order control contains one plus label. The All orders view clears the date filter so it spans the full order history, while other status tabs use today by default. Add product detail opens as a centered white/lavender form card over a transparent black backdrop.
- Opening the manual order card presents a large centered form over a transparent black backdrop; the card remains responsive and scrollable on small screens.
- The overlay is a single aligned card surface with one shared width for its header and form body.
- The manual order overlay uses a shared modal body wrapper so the header, form, and footer remain aligned across viewport sizes.
- The overlay shell stacks its header and body vertically so no backdrop gap appears between card sections.
- The open manual order header uses a compact close icon, and the product catalog uses two column preview cards on desktop with a single column fallback on small screens.
- Product catalog cards open as centered 75%-viewport editor modals over a transparent black backdrop. Backdrop click and Escape close the modal.
- Product editor modals use a real working close button, reduced corner radius, a bottom red Delete action with existing double confirmation, and an Availability control for Active or Archived products.
- Developer navigation includes an Admin password screen showing pending reset requests and a confirmation form for replacing the admin passcode.

## Rules for future UI work

- Preserve safe areas and avoid placing controls beneath fixed bars or notches.
- Keep related controls grouped and use larger spacing between distinct sections.
- Keep text concise; do not add helper copy unless it explains a necessary action.
- Preserve keyboard focus, visible states, labels/ARIA attributes, and usable touch targets.
- Treat screenshots as visual references; verify actual behavior in the current DOM and CSS before changing layout.

No formal component library or design-token source is currently present.
