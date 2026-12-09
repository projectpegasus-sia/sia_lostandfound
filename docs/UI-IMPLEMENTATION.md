# PUP-SPOT front-end implementation

## Scope

This change implements the website's presentation and client-side interactions on `Frontend-implementation`. PHP controllers, services, repositories, database scripts, authentication rules, and matching logic are unchanged.

The supplied Figma file is the flow reference. Its canvas inventory was accessible, but detailed screen and asset reads were blocked by the Figma Starter-plan MCP quota. The user explicitly authorized an original, cleaner redesign. This implementation therefore does not claim pixel-for-pixel Figma fidelity.

## Run the local preview

Requires Node.js. From the repository root:

```powershell
node scripts/preview.mjs
```

Or double-click `start-preview.cmd`. Open:

`http://127.0.0.1:4173/app.html?demo=1`

The preview server binds only to this computer. It serves static front-end files; it is not a replacement backend. Refresh to see saved code changes.

Sample sign-in details:

| Workspace        | Name / identifier  | Password |
| ---------------- | ------------------ | -------- |
| Student          | student@pup.edu.ph | Demo123! |
| Campus staff     | staff              | Demo123! |
| Account reviewer | reviewer           | Demo123! |

Demo mode is enabled only by `?demo=1`, is visibly labeled, and never substitutes for a failed live API request. Sample reports, claims, profile changes and staff decisions are stored in browser local storage; sample sign-in state is scoped to the browser tab's session storage. Reset demo restores the sample records. No password, student ID image bytes, or real reset code is stored. Sample registration stays pending and does not create a working real account. Demo photo previews use temporary browser object URLs, are not uploaded, and do not survive a full page refresh. No email or SMS is sent. Password-reset screens show the real request flow but cannot issue codes in demo mode.

Without `?demo=1`, `public/js/api.js` calls the existing same-origin `/api/public/` and `/api/admin/` endpoints. The existing project README describes PHP, PostgreSQL and matching-service setup. Backend configuration and live integration verification are outside this front-end assignment.

## Design concept

### Light and dark themes

The header's moon/sun button switches the entire front end between light and dark modes. The first visit follows the system color preference; an explicit choice is stored under `pup-spot-theme`, restored before the stylesheet paints, and synchronized between tabs. If browser storage is unavailable, switching still works for the current page. Theme changes preserve forms, navigation, and scroll position.

Dark mode uses a plum-black base (`#17131d`), layered panels (`#211b28` / `#282330`), pale text (`#f4eef4`), softer secondary text (`#bbaec3`), and pink brand accents (`#f2a6c8`). Primary buttons retain a darker maroon fill for white-text contrast. Product photographs retain their original colors. Forms, validation messages, status badges, dialogs, student navigation, staff tables, empty states and notifications each have explicit dark treatments.

### Soft lighting and interior pages

The hero retains its original soft light gradient. Its animation follows a smoother three-point diagonal sweep with a slight rotation, over an 18-second alternating cycle (22 seconds on mobile). The stronger key/rim layers were removed at the user request so the original object colors and material detail remain clear. Pause/play stops the scene and light together; reduced-motion makes the light static, and offscreen/hidden-tab pausing remains in effect.

Catalog tools and staff search sit in defined panels. Account-page headings use coordinated subtle backgrounds, item cards have clearer borders and hover depth, detail copy has its own reading surface, and form guidance panels share the same visual system. These are presentation changes; data and backend behavior are unchanged.

The implementation applies the installed `figma-prototype-pro` workflow (concept, tokens, interaction map, and QA), along with frontend-design, image-generation, PDF review, and Playwright guidance.

PUP-SPOT is a friendly campus recovery desk: recognizable everyday belongings, a calm directory, and carefully separated student and staff workspaces. Tone: warm, clear, trustworthy; never corporate stock imagery.

The landing page uses an original, full-width studio still life as its signature moment. Clickable item markers were removed at the user's request; gentle scene movement and a soft lighting sweep provide motion instead. A visible pause control stops both. Quiet mint, lilac and stone surfaces frame the item catalog; deeper maroon anchors primary actions and the staff desk. Sections move from white into subtle color gradients so the page has rhythm without competing with its content.

| Token      | Value / role                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------------ |
| Brand      | `#761b3e`, campus maroon                                                                                                 |
| Brand dark | `#51102a`, primary hover                                                                                                 |
| Ink        | `#292530`, main text                                                                                                     |
| Muted      | `#746e7b`, supporting text                                                                                               |
| Surface    | `#f6f5f8`, quiet panels                                                                                                  |
| Mint       | `#e3eee5`, recovery and reassurance                                                                                      |
| Accent     | `#dbe7a5`, small highlights                                                                                              |
| Danger     | `#ac2540`, explicit error/destructive states                                                                             |
| Type       | System Segoe UI / Arial, no external font request                                                                        |
| Layout     | Responsive max-width container; grid adapts to two columns on mobile; account navigation becomes horizontally scrollable |
| Spacing    | 4/8 px basis; generous hero spacing and compact form groups                                                              |
| Motion     | `150ms` feedback; `180ms` dialogs; `550ms` one-time scroll reveals; `600–850ms` initial hero                             |

## Interaction map

| Element                                     | Trigger                          | Action                                                      | Motion                                                           | Reduced-motion behavior                             |
| ------------------------------------------- | -------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------- |
| Hero copy and scene                         | Page entry                       | Introduce the recovery board                                | Short opacity / transform entrance; no layout animation          | No entrance animation                               |
| Item scene                                  | Page entry                       | Gently move the photographed belongings as one scene        | Bounded transform-only drift, 14s alternating cycle              | Static image                                        |
| Ambient lighting                            | Page entry                       | Add depth without moving the text or buttons                | Slow gradient-layer transform / opacity, 18s cycle (22s mobile)  | Static light                                        |
| Pause / Play motion                         | Click / Enter                    | Pause or resume both scene and lighting                     | Animation play state; no layout change                           | Motion off                                          |
| Catalog cards / process / CTA               | Enter viewport                   | Reveal once, then unobserve                                 | 550ms opacity / 16px transform; 55ms bounded stagger             | Always visible                                      |
| Header / scroll line                        | Scroll                           | Add subtle header depth and show page progress              | Passive scroll handler; at most one requestAnimationFrame update | Progress remains functional; no autonomous movement |
| Cards                                       | Hover                            | Highlight the find                                          | Small brightness change / photo transform                        | No photo movement                                   |
| Category / search / filters                 | Input / click                    | Filter real item records; show count and empty result       | Immediate functional update                                      | Same                                                |
| Save find                                   | Click                            | Toggle account-specific browser shortlist                   | Button color feedback and status toast                           | Same without movement                               |
| Report step                                 | Valid Continue / Back            | Preserve draft and advance / go back                        | Functional content change                                        | Same                                                |
| Forms                                       | Invalid submit / service failure | Inline errors, focused first invalid input, preserved text  | No shaking or blocking animation                                 | Same                                                |
| Upload                                      | Select / remove                  | Validate type, size and count; preview selected files       | Static preview                                                   | Same                                                |
| Cancel report / staff decision / demo reset | Click                            | Explain impact and require confirmation                     | 180ms dialog entrance                                            | No dialog movement                                  |
| Dialog                                      | Escape / outside click / Go back | Dismiss and restore focus; blocked during submission        | Native modal behavior                                            | Same                                                |
| Mobile menu                                 | Button / Escape / navigate       | Toggle accessible navigation                                | No layout interpolation                                          | Same                                                |
| Async submission                            | Submit                           | Disable repeated submit; display errors or confirmed result | Small loading indicator                                          | Static loading indicator                            |

The only continuous decorative movement is the bounded scene/light animation, with an explicit pause control and a reduced-motion fallback. No animated layout dimensions, scroll hijacking, or pointer-following loops are used. Browser back/forward uses hash navigation. The scroll observer disconnects on route changes; stale requests cannot overwrite a newer view.

## Dynamic items and imagery

The follow-up usability pass keeps search, category, location and date filters in the catalog URL. Opening a find and returning restores that view. Items with more than one photograph show keyboard-operable thumbnails and a photo counter. Staff inventory has its own search and status filter. Student and staff detail screens keep their parent navigation section highlighted.

Forms identify required fields before submission. Password inputs include explicit show/hide controls without changing the entered value. Hero motion responds immediately when the system's reduced-motion preference changes, preserves a manual pause across that change, and automatically pauses when the hero is offscreen or its tab is hidden. Its observers and preference listeners are removed when leaving the page.

The visual design is a reusable default, not a fixed list of eight items. The same card component consumes item title, category, location, date, status and images. New images are contained within a reserved image area, with an explicit missing-photo state. Long names wrap. Staff edit links use each record's own ID.

The eight starter images are sample fixtures only. They are provided by an original product-photo atlas; CSS selects each square without distorting proportions. Live item photographs remain dynamic and never use a sample illustration as a substitute for a missing real photo. Newly added demo items use the selected photo preview during the current page session.

Original generated assets were created with the built-in image-generation tool:

| Local asset                            | Final prompt brief                                                                                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/assets/campus-still-life.png`  | Premium studio still life of a sage bottle, leather wallet, charcoal headphones, blue notebook and lanyard keys on maroon plinths, soft mint accent, no text or logos.          |
| `public/assets/campus-items-atlas.png` | Exact 4-by-2 studio product grid: bottle, wallet, headphones, keys, backpack, notebook, umbrella and charger, each centered on a coordinated pale background, no text or logos. |

The brand now uses the user's supplied PUP SPOT logo: `public/assets/pup-spot-logo-original.png` preserves the supplied artwork, while `spot-mark.svg` is a compact vector adaptation of its orbit, pin, target and star for navigation and the favicon. The responsive wordmark uses “PUP SPOT” and “LOST & FOUND,” with theme-aware text colors. Supporting illustrations are original project assets. Generated sample imagery is not evidence of a real recovered item.

## Administrator account management

Super Administrators have an **Admin accounts** navigation entry at `#staff/accounts`, with name/ID search, role filters, account detail views and create/edit forms. Existing GET `/api/admin/admins`, POST `/api/admin/admins/add`, PATCH `/api/admin/admins/update/{id}` and DELETE `/api/admin/admins/{id}` endpoints provide all live data; no backend files were changed. Detail views use the list response because the backend has no individual administrator GET route.

The form submits only edited fields and omits blank replacement passwords. Eight-character minimum passwords match the existing backend. Delete is available in account details and requires confirmation naming the account. Failed saves preserve the form, while failed deletions leave a retryable dialog open. Self-deletion, self-demotion and removing the last Super Administrator are blocked in the interface and remain subject to server enforcement. The local demo provides CRUD fixtures without storing passwords or enabling new demo logins.

## Super Administrator settings

The campus desk exposes Settings only to `super_admin` accounts, matching the existing server permissions. It configures TextBee's API key/base URL and EmailJS's service ID, template ID, public key and base URL through the existing settings endpoints. Provider cards show configuration sources without implying successful delivery.

Masked keys never populate editable fields. Blank key inputs retain existing values, while an explicit clear action removes a saved override using `null`; the server may then use its environment configuration. Save submits only edited fields, preserves edits on failure, and reloads source metadata after success. The local demo supports `superadmin` / `Demo123!` and stores only a mask for entered keys. No backend files or delivery behavior were changed.

## QA feedback reconciliation

### Functional QA summary

The 6 December 2026 summary reports complete wiring across 98 prototype screens and identifies missing form error states. The front end provides required-field, email, password confirmation, future-date/time, ownership-answer, upload type/count/size, duplicate-claim, service error, loading and success handling. Mobile, focus, keyboard and motion checks are performed separately because prototype link checks do not establish these behaviors.

### Testing report

The other report describes an earlier, limited flow and asks for registration, claims, sign-out, clearer staff/student separation and protection from accidental actions. The implementation includes these routes, separate staff authentication and navigation, role-aware account-review screens, sign-out controls, and confirmation dialogs for report cancellation and staff decisions. Staff cannot accidentally navigate through a fake student preview shortcut.

See `FRONTEND-QA.md` for executed checks, fixes and remaining verification limits.
