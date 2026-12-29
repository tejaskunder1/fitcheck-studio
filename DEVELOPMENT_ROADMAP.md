# FitCheck Studio — Development Roadmap

This roadmap is the source of truth for development progress. The same functional roadmap applies to both editions, while branding and deployment settings remain separate.

## Project guardrails
- Keep the project free to use: no paid APIs, subscriptions, usage-based services, or surprise billing.
- Preserve the existing `fitcheck_studio_v2` localStorage key and current data shape (`items`, `history`).
- Never discard wardrobe items, photos, IDs, favourites, wear counts, or history during feature work.
- Keep the personalised and public repositories separate. Personal branding belongs only in the personalised edition.
- Make small, reversible changes. Fetch the current file SHA immediately before each update.
- Validate every inline JavaScript block with a syntax check before committing.
- Bump the service-worker cache version when deployed app assets change.
- Report source checks, automated logic tests, and real browser/device tests separately.

## Milestones

| Milestone | Scope | Acceptance criteria | Status |
|---|---|---|---|
| 1. Core wardrobe and fashion engine | Clothing categories, garment roles, outfit structure, filters, one-piece support | Expanded categories map to correct roles; layers are not standalone base tops; one-piece outfits can be suggested and logged; existing storage format remains intact | Complete — source checks passed |
| 2. Recommendation quality | Colour, pattern, silhouette, occasion, layering and repeat handling | Fixed representative regression checks pass; structurally invalid formal combinations are excluded; scoring has a defined stopping rule | Complete — reopen only for reproducible failures |
| 3. Wardrobe and laundry management | Status transitions, wear counts, laundry, editing, search, favourites and history | Laundry and wear-count logic, search/filter coverage, stable history actions, import validation and edit preservation pass source-level checks | Complete — browser/device verification remains in Milestone 6 |
| 4. User experience | Five tabs, add/edit flow, empty/error states, mobile layout, edition branding | Responsive breakpoints, five-tab navigation, modal keyboard support, visible focus, reduced motion and edition branding checked; user confirmed both editions' add/edit/delete smoke test | Complete — source checks + user smoke test |
| 5. PWA and data reliability | Installation, service worker, offline shell, backup export/import, persistence | Manifest, app-shell precache, cache versioning and backup validation pass; user confirmed PWA/offline check; existing storage key and data shape preserved | Complete — source checks + user confirmation |
| 6. Final validation and release | Regression suite, real-device validation, deployment verification | Automated source validation passes on both repositories; GitHub Pages builds/deployments succeed; user confirms add/edit/delete smoke test and offline check; release notes and setup docs added | Complete for current release scope |

## Recommendation-engine stopping rule
Do not continue tuning recommendations once the fixed test set passes:
1. Base top + bottom combinations are structurally valid.
2. One-piece garments work without requiring a bottom.
3. Jackets, blazers and other outer layers are optional layers, never the only base garment.
4. Formal outfits reject clearly casual combinations and support appropriate formal layers/footwear.
5. Pattern and colour scoring avoids obvious clashes without forcing every outfit into neutral colours.
6. Unavailable/dirty items are not suggested as clean wearable pieces.
7. Repeated suggestions are reduced where enough alternatives exist.

Only reopen this milestone for a reproducible failure or a clearly stated user requirement.

## Test and release log

| Date | Edition | Check | Result |
|---|---|---|---|
| 2026-12-29 | Personalised + Public | Inline JavaScript syntax (2 blocks per edition) | Pass |
| 2026-12-29 | Personalised + Public | Existing storage key and five main tabs | Pass |
| 2026-12-29 | Personalised + Public | Expanded clothing categories present | Pass |
| 2026-12-29 | Personalised + Public | Service-worker cache version | v4 |
| 2026-12-29 | Personalised + Public | Real browser/device workflow test | Not yet performed |


| 2026-12-29 | Personalised + Public | Synthetic recommendation regression: jacket role, one-piece role, one-piece base, formal shirt/chinos with blazer + loafers, no sneakers in formal output | Pass |
| 2026-12-29 | Personalised + Public | Uploaded backup fixture: 27 items, 5 history entries; unique IDs, photo data-URI validity and JSON round-trip | Pass |
| 2026-12-29 | Personalised + Public | PWA source checks: viewport metadata, responsive media queries, service-worker registration, export/import handlers | Pass |
| 2026-12-29 | Personalised + Public | Branding separation: Tejas signature present only in personalised edition | Pass |


| 2026-12-29 | Personalised + Public | Formal-mode regression: casual T-shirt/jeans foundations rejected; shirt/chinos with blazer + loafers accepted; one-piece and layer roles retained | Pass |
| 2026-12-29 | Personalised + Public | Service-worker cache refreshed after formal rule change | v5 |


| 2026-12-29 | Personalised + Public | Wear-count regression: first wear increments count; second wear marks washable clothing as needing wash; history entry added each time | Pass |
| 2026-12-29 | Personalised + Public | PWA manifest JSON, standalone display, service-worker offline fallback and network-first navigation checks | Pass |
| 2026-12-29 | Personalised + Public | Edit-form source review: existing item ID, photos, wear count, favourite and creation date retained unless intentionally changed | Pass — source review |


| 2026-12-29 | Personalised + Public | Colour/pattern regression: neutral pairing scores well; two busy patterns are penalised versus one busy + one solid | Pass |


| 2026-12-29 | Personalised + Public | Cross-edition laundry parity: second wear moves washable garments/layers to laundry; footwear/accessories keep wear counts without being auto-marked dirty | Pass |


| 2026-12-29 | Personalised + Public | Backup import: valid archive accepted; duplicate item IDs rejected without overwriting current data; uploaded archive structure validated (27 items, 5 history entries) | Pass |
| 2026-12-29 | Personalised + Public | Inline JavaScript syntax after import guard changes | Pass (2 blocks per edition) |


| 2026-12-29 | Personalised + Public | Laundry action labels now match transitions: clean → needs wash → start washing → mark clean | Pass |


| 2026-12-29 | Personalised + Public | History regression: stable IDs for new entries; legacy duplicate timestamps remain addressable independently for favourite/delete actions | Pass |
| 2026-12-29 | Personalised + Public | Wardrobe search now includes notes; filter includes items currently in laundry | Pass |
| 2026-12-29 | Personalised + Public | Inline JavaScript syntax after history and wardrobe updates | Pass (2 blocks per edition) |


| 2026-12-29 | Personalised + Public | Stable history keys tested with duplicate legacy timestamps: only selected entry toggles favourite or deletes | Pass |
| 2026-12-29 | Personalised + Public | Wardrobe search by notes and currently-in-laundry filter tested against representative data | Pass |
| 2026-12-29 | Personalised + Public | JavaScript syntax after history and filter improvements | Pass |


| 2026-12-29 | Personalised + Public | Clothing editor keyboard support: initial focus, Escape to close, listener cleanup and return focus | Pass (logic-level) |
| 2026-12-29 | Personalised + Public | Edit preservation: favourite, wear count, photos, creation date and additional existing fields retained | Pass (logic-level) |


| 2026-12-29 | Personalised + Public | PWA source validation: manifest, icon, service-worker syntax, app-shell precache, registration and cache version | Pass (source-level; live offline test pending) |
| 2026-12-29 | Personalised + Public | Accessibility source validation: visible keyboard focus and reduced-motion preference support | Pass (source-level) |
| 2026-12-29 | Personalised + Public | Branding separation: personal signature only in personal edition; public edition has no personal signature | Pass |


| 2026-12-29 | Personalised + Public | Escape-key regression for both Add and Edit dialogs; verified listener cleanup and focus return | Pass (logic-level) |


| 2026-12-29 | Personalised + Public | Modal focus trap: forward Tab and reverse Shift+Tab stay within dialog; Escape closes | Pass (logic-level) |


| 2026-12-29 | Personalised + Public | Compared inline application scripts across editions; both now match exactly, with branding differences isolated to markup/CSS | Pass |


| 2026-12-29 | Personalised + Public | Added README with setup, local-data privacy, free-service scope, PWA requirements and backup instructions | Pass |


| 2026-12-29 | Personalised + Public | Added dependency-free Node validation script for app scripts, PWA metadata, service worker, storage key and accessibility checks | Added; local execution still pending |


| 2026-12-29 | Personalised + Public | Backup-rendering safety: allow-listed image data URLs, escaped dynamic action arguments, and escaped imported text/attributes | Pass (adversarial source-level checks) |


| 2026-12-29 | Personalised + Public | GitHub Pages build and deployment workflow for the latest committed source | Pass (deployment job success) |


| 2026-12-29 | Personalised + Public | GitHub Actions Node.js source-validation workflow: edition-specific checks on pushes and pull requests | Pass (both repositories) |
| 2026-12-29 | Personalised + Public | Latest source-validation workflows and GitHub Pages deployments | Pass (all jobs successful) |
| 2026-12-29 | Personalised + Public | User-reported phone smoke test for both editions: load, add, edit, delete and offline/PWA check | Pass (user confirmed) |

## Current next actions
- Current release milestones are complete. Continue only for reproducible bugs, user-requested features or compatibility updates.
- Keep the two editions' application logic in sync while preserving their separate branding.
