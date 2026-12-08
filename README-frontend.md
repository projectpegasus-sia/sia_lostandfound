# PUP-SPOT front-end preview

A responsive campus lost-and-found interface. This deliverable changes the front end only.

## Open locally

1. Install Node.js if it is not already installed.
2. Double-click `start-preview.cmd` on Windows, or run `node scripts/preview.mjs` from this folder.
3. Open **http://127.0.0.1:4173/app.html?demo=1**.

Keep the preview terminal running. Refresh the browser after editing files.

## Demo sign-in

- Student: `student@pup.edu.ph` / `Demo123!`
- Staff: `staff` / `Demo123!`, through **Campus desk** in the footer
- Account reviewer: `reviewer` / `Demo123!`
- Super Administrator: `superadmin` / `Demo123!`; open **Settings** in the campus desk

The demo uses sample records stored in your browser. It does not send messages or upload files to a server. Newly selected item photos are temporary previews and do not survive a full refresh. **Reset demo** restores sample records. Registrations demonstrate the pending-review state; they do not create real accounts. Use the supplied demo accounts to explore.

## Included

- Site-wide light/dark mode with a header toggle, remembered choice, and system-preference support
- Soft studio lighting with a smoother moving glow, pause/play and reduced-motion behavior

- Full-width image-led hero with gentle item-scene and ambient-light animation, pause/play control and reduced-motion fallback
- Catalog filters that survive navigation/reload, saved finds, and item details with multiple-photo thumbnails
- Student sign-in, registration, password-reset screens and sign-out
- Lost-report wizard with optional date/time, photo validation, matching suggestions and cancellation confirmation
- Individual suggested-match removal from My lost reports, with confirmation, retry handling and persistence; the report and catalog item remain available
- Ownership claims, evidence, statuses and pickup instructions
- Notifications and profile editing
- Unread notification badge on the header icon, updated on navigation, every 30 seconds while visible, on tab focus, and after marking notifications read; counts above 99 display as `99+`
- Separate staff desk, searchable inventory with status filters, inventory forms, claim review and student registration review
- Super Administrator settings for the existing TextBee and EmailJS integrations, with source indicators, explicit override clearing and masked-key handling
- Super Administrator **Admin accounts** page with search, role filters, account details, creation, name/role/password editing and confirmed deletion
- Responsive layouts, keyboard navigation and explicit loading/error/empty/success states

The default item layout accepts new titles, categories, photos and statuses. The starter photos are sample content, not fixed records.

## Backend handoff

Open `/app.html` without `?demo=1` only when serving the full repository through its PHP application. The front end then uses the existing same-origin APIs. This standalone front-end archive includes no PHP/database implementation. See the main repository README for backend setup.

Settings uses the existing `GET /api/admin/settings` and `PATCH /api/admin/settings` endpoints and requires a real `super_admin` account. Only edited fields are submitted. Blank key fields retain existing keys; clearing a saved override submits `null` and may restore the server environment value. Demo mode stores only a masked configured state for keys and never contacts providers. Real database writes and message delivery still require verification in the team's configured PHP environment.

Admin accounts uses the existing `/api/admin/admins` list/delete, `/api/admin/admins/add` creation and `/api/admin/admins/update/{id}` update endpoints. Sign in as `superadmin` in the local demo and select **Admin accounts**. Blank edit passwords retain the existing password; passwords are never displayed. Your own account and the last Super Administrator are protected from deletion and role removal. Demo account changes persist as sample records, but entered passwords are not stored and newly created demo accounts cannot sign in. Real account access remains enforced by the existing backend.

See `docs/UI-IMPLEMENTATION.md` for the design system and interaction map, and `docs/FRONTEND-QA.md` for checks and verification limits.
