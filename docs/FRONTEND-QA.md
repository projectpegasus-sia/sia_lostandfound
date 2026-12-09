# Front-end QA report

Date: 8 December 2026. Scope: local front-end preview in Chromium with explicitly labeled sample data. This is not a live backend or production certification.

## Results

The primary browser suite passed 51 checks, with zero JavaScript runtime exceptions during the tested flows. A service-failure pass passed 9 checks for recoverable errors and retry behavior. A second pass passed 11 checks for registration, dynamic new items, mobile staff logout, keyboard skip navigation and rapid route changes. These checks use rendered controls and observe the resulting page and state.

| Area                | Executed checks                                                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Landing             | Noninteractive item scene; visible pause control; links to the selected find in the catalog; no horizontal overflow; hero geometry remains stable after scrolling         |
| Sign-in             | Empty required fields; incorrect password; successful sign-in; return to the selected item                                                                                |
| Catalog             | Seeded records; no-results state; reset; category filtering                                                                                                               |
| Saved finds         | Correct selected record; account-scoped shortlist; unsave; empty state                                                                                                    |
| Lost report         | Missing required fields; Back preserves the draft; future date rejection; file type validation; photo preview and removal; complete submission                            |
| Report cancellation | Escape dismisses confirmation; confirmed action changes the selected record                                                                                               |
| Ownership claim     | Evidence required; correct item; confirmed submission; duplicate pending claim rejected                                                                                   |
| Profile             | Invalid email rejected; successful change confirmation                                                                                                                    |
| Notifications       | Read-all changes state and persists                                                                                                                                       |
| Staff               | Separate sign-in; correct inventory-row edit targets; item edits; selected claim evidence; approval confirmation; student pickup notice; registration rejection; sign-out |
| Account reviewer    | Inventory route is redirected to the permitted registration-review workspace                                                                                              |
| Registration        | Required fields; password mismatch; submitted registration remains pending                                                                                                |
| New item            | New title appears in inventory and landing highlights; uploaded image is used rather than a seed image; image is contained; long title fits 320px                         |
| Mobile              | Navigation open / Escape close; staff sign-out available; no overflow on home, catalog, report, claims and profile at 320px                                               |
| Keyboard            | Skip link focuses main content without accidentally routing to a missing page                                                                                             |
| Service failures    | Mocked 503 responses for cancellation, notification updates, profile edits and registration upload; controls re-enable; input and selected photo remain; retry succeeds   |
| Async navigation    | A pending catalog request does not replace a newer profile view                                                                                                           |
| Motion              | CTA reveals on scroll and remains visible; scroll progress updates; hero stays within the viewport; reduced-motion disables the image entrance and leaves content visible |

Automated axe-core WCAG A/AA checks reported zero violations on home, catalog, student login, registration, report, claims, profile and staff login. This does not replace a complete assistive-technology audit. The full-width hero was also checked at 1440, 1024, 768, 390 and 320 pixels for horizontal overflow, motion-control visibility, full-width geometry and stable dimensions during scrolling, plus a separate reduced-motion and accessibility check.

## Follow-up usability pass

The follow-up pass added 29 browser checks covering runtime reduced-motion changes, manual-pause preservation, offscreen pause/resume, password visibility, required-field guidance, combined catalog filters, filtered return navigation, reload persistence, detail-page navigation, staff inventory search/status/empty states, multi-photo selection, and mobile control layouts. All 29 passed without runtime exceptions.

The nine service-failure checks and the existing 51-check flow suite were rerun successfully: 89 browser checks passed across these three follow-up suites. The eight-page axe-core A/AA pass again reported zero violations. Seven desktop/mobile screenshots were captured for visual review, including the updated login, reporting, catalog and staff inventory views.

Fixes and improvements in this pass:

- The hero control now responds to system motion-preference changes without needing a reload. Manual pause is preserved, and animation stops when the hero is offscreen or the tab is hidden.
- Search, category, location and date filters survive item-detail navigation and reloads. A clear action remains available outside the expanded filter panel.
- Photo thumbnails and a live counter expose multiple supplied images without changing item data or backend storage.
- Required-field guidance and password show/hide controls are consistent across student and staff forms.
- Detail routes retain the correct parent navigation state, including an explicit `aria-current` value.
- Staff inventory supports search, status filtering, an empty-result state and reset.
- The new URL persistence initially collided with a local variable named `location`; the targeted return/reload test caught it, and the variable was renamed before delivery.

## Lighting animation checks

The latest lighting refinement restores the original single soft gradient and removes the stronger rim-light layer at the user's request. Its three-point sweep runs for 18 seconds on desktop and 22 seconds on mobile. Seventeen focused checks passed: original gradient colors, bounded opacity (0.24–0.55), distinct animation positions, pause/play, reduced motion, responsive layouts and homepage accessibility scans in both themes. A screenshot was reviewed at the brightest animation position to check that object detail remains clear. Real-device frame-rate profiling remains unverified.

## Dark-mode checks

The theme/lighting suite passed 26 checks, including system preference on first visit, explicit light/dark choices, reload persistence, keyboard use, route persistence, cross-tab synchronization and a reachable theme control at 1440, 1024, 768, 390 and 320 pixels.

Automated axe-core A/AA scans returned zero violations for 15 page types in each theme (30 page/theme combinations). Separate scans also passed for a dark confirmation dialog and a dark form showing required-field errors. The dark catalog, report form and staff inventory were checked for overflow at 320px. These automated checks are not a full accessibility or assistive-technology certification.

## Original implementation fixes

- Search icon overlapped placeholder text because a general input selector had higher specificity. Search padding now wins explicitly.
- Mobile staff sign-out was hidden with desktop header actions. The mobile menu exposes the staff action separately.
- Clicking the skip link would have changed the hash to an unknown route. It now focuses main content directly.
- A slower earlier route could have replaced a newer view. API responses carry a view generation, and stale responses are ignored.
- Editing a sample inventory item cleared its existing photo references. Existing images are retained.
- Sample photo tiles could distort in rectangular slots. The atlas uses square geometry, while uploaded photographs use containment.
- The user requested removal of the hero�s item markers. The final design uses gentle scene motion and ambient lighting with a visible pause control instead.
- The full-width hero separates white headline text from its image with a dark gradient and gives the primary action a light green background and darker text.
- Async confirmation/read-all failure handlers now retain their button reference across awaits, so a failed action can be retried without a runtime exception.
- Form failure states missing from the prototype are represented in the website, including inline validation and upload feedback.

## Settings verification

The settings-specific browser suite passed 26 checks covering all six supported fields, role restrictions, unchanged-key handling, edited-field submission, discard, explicit clearing, URL validation, masked-value rejection, demo key storage, runtime errors and responsive layouts at 768, 390 and 320 pixels. Axe-core returned zero A/AA violations on Settings in light and dark themes.

A separate 13-check suite mocked the existing API in non-demo mode. It verified GET/PATCH paths, the nested settings payload, omitted unchanged values, explicit replacement and null clearing, backend 403 handling, and recoverable 503 failures. These are contract tests; they do not establish actual database writes or provider delivery. Existing PHP settings code was inspected and left unchanged.

## Administrator account verification

The account browser suite passed 47 checks: Super Administrator navigation and role restrictions, search/filters and empty states, creation validation, view/edit/delete flows, no-op saves, password omission and demo storage, reload persistence, own-account protection and not-found handling. List, detail, create and edit screens passed axe-core A/AA scans in both themes and fit 390px and 320px without horizontal overflow.

Another 12 mocked non-demo API checks passed for the existing list/create/update/delete endpoints, exact request payloads, duplicate-name errors, password replacement, failed save/delete retries, own-name header refresh and blocked staff access. These tests did not create, edit or delete real backend accounts. Database-backed CRUD remains unverified in the team's configured PHP environment.

## Not verified

- Real PHP/PostgreSQL authentication, authorization, writes, matching scores, account approval and image storage. No backend files were changed for this assignment.
- Actual email/SMS delivery or password-reset codes. Demo mode sends nothing.
- Exact Figma visual fidelity: detailed screen/asset reads hit the connected Starter-plan quota; the user authorized a redesign.
- Real-device GPU performance, Safari/Firefox behavior, screen-reader usability and a full WCAG conformance audit. Browser checks used Chromium on this computer.
- Security guarantees from client-side code. UI role restrictions supplement, and cannot replace, the existing server checks.

## Practical next improvements

1. Connect and verify these front-end flows against the team's configured backend using disposable test accounts.
2. Replace sample imagery with actual found-item photographs through the existing image endpoints.
3. Run a short real-phone and assistive-technology pass before release.

No known blocking front-end issue remained in the executed checks. This report does not assert that software can be guaranteed free of every bug.

## Notification badge follow-up

The header now reads the existing `GET /api/public/notifications/unread-count` endpoint. It hides zero counts, caps the visible label at `99+` while exposing the full accessible count, and refreshes on navigation, focus, visibility return and every 30 seconds while the student view is visible. Read actions synchronize the count from the updated notification list. Background failures preserve the last known count; sign-out clears it and stops polling.

Twenty-five targeted browser checks passed, including polling, error handling, read actions, both themes, accessibility scans and layouts down to 320px. Three additional checks used the real local PHP/PostgreSQL backend: the badge matched the server count, fell from 3 to 2 after marking a temporary test notification read, and persisted after reload. The temporary record was removed. The existing 51-check regression and 9-check failure suites also passed. No backend source files changed for this feature.

## Individual match removal follow-up

Students can confirm removal of one suggestion from their report using the existing `DELETE /api/public/lost-reports/{id}/matches/{matchId}` endpoint. The UI uses the match ID, retains the card on failure, supports retry, and restores keyboard focus after removal. Removing the last suggestion shows the active-report empty state. Confirmation explains that the catalog item remains and a later matching update may suggest it again. Demo removals persist per report.

Twenty-five targeted browser checks passed, covering request scope, cancellation, failures, reloads, focus, both themes, accessibility and layouts down to 320px. Five demo checks passed. Thirteen real PHP/PostgreSQL checks passed: signed-out access returned 401; a different student and a match belonging to another report returned 404; owner removal deleted only the selected row; the report, catalog and other report stayed intact; reload preserved removal; repeated deletion returned 404. Temporary QA reports and their notifications were removed after testing. No backend source files changed.

## Optional lost date and time

The lost-report form now labels date and time optional and allows either or both to be blank. Existing future-date and supplied date/time validation remains in place. Nine targeted checks passed, including date-only/time-only progression, blank-field review, future-date rejection and a real PHP submission saving both fields as null. The saved report displayed "Date not recorded." The temporary QA record was removed; no API or database source changes were needed.
