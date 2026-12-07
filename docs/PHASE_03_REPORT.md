# EQUIRA Phase 3 Report

Phase 2 Repairs, Design System & Visual Foundation · 6 December 2026

## 1. Phase Status

**COMPLETE · 100% · 33/33 acceptance criteria passed.**

Zero acceptance criteria failed or remain untested. Cross-browser, assistive technology and external account checks outside the acceptance list are recorded in sections 8 and 18.

| # | Acceptance criterion | Result |
| ---: | --- | --- |
| 1 | The obsolete TypeScript development watcher issue is resolved. | PASS |
| 2 | No active development command attempts to load tsx. | PASS |
| 3 | No active development command references src/index.ts. | PASS |
| 4 | In-place npm ci succeeds. | PASS |
| 5 | npm run dev starts frontend and backend on the default ports. | PASS |
| 6 | Frontend hot module replacement works. | PASS |
| 7 | Native Node watch mode works. | PASS |
| 8 | Production startup works. | PASS |
| 9 | All existing automated tests pass. | PASS |
| 10 | All 14 API endpoints pass verification. | PASS |
| 11 | All 207 breed profiles render. | PASS |
| 12 | All 207 directory cards render. | PASS |
| 13 | No application console errors or warnings remain. | PASS |
| 14 | No active TypeScript application source remains. | PASS |
| 15 | No active Tailwind styling remains. | PASS |
| 16 | The refined Moss & Moonlight palette is implemented. | PASS |
| 17 | Semantic design tokens are implemented. | PASS |
| 18 | Responsive typography is implemented. | PASS |
| 19 | A consistent spacing system is implemented. | PASS |
| 20 | Reusable UI styling is standardized. | PASS |
| 21 | Buttons and form controls are consistent. | PASS |
| 22 | Card treatments are consistent. | PASS |
| 23 | Photography presentation is consistent. | PASS |
| 24 | Loading and error states are consistent. | PASS |
| 25 | Responsive defects discovered during this phase are resolved. | PASS |
| 26 | Accessibility improvements are verified and documented. | PASS |
| 27 | Existing routes and functionality are preserved. | PASS |
| 28 | All breed data and research remain unchanged. | PASS |
| 29 | All photographs and credits remain unchanged. | PASS |
| 30 | Phase 1 security protections remain effective. | PASS |
| 31 | The design system documentation is complete. | PASS |
| 32 | Final screenshots are captured. | PASS |
| 33 | The Phase 3 completion report is complete. | PASS |

## 2. Phase 2 Repairs

The reported `ERR_MODULE_NOT_FOUND` came from the pre-migration Node watcher PID 4212, launched with `--import tsx` and `src/index.ts`. Its sibling EQUIRA Vite instance PID 8916 held port 5173. Both belonged to the older root EQUIRA job under VS Code. The active manifests already used `node --watch src/index.js` and `node src/index.js`. No workspace VS Code task or launch configuration was present that reinstated the old entry point.

Enumerated the target Windows console members, confirmed only the verified shell and EQUIRA job chain, and sent Ctrl+C to that console. The obsolete workers exited and both default ports became available. In-place `npm ci` installed 281 packages and audited 285 successfully, with zero vulnerabilities. The lockfile and application dependencies were retained. [Windows console control events](https://learn.microsoft.com/en-us/windows/console/generateconsolectrlevent)

`npm run dev` started Vite on 5173 and the native API on 3001. React HMR applied and reverted a temporary JSX attribute without reloading the page. A reversible server comment replaced the API listener twice and restored healthy Atlas connectivity both times. Baseline lint, tests, build, standard browser run, and the full 207-breed sweep passed. Ctrl+C released all baseline verification ports. The same default-port workflow started successfully after the design changes.

The directory previously rendered literal question marks around a search query. Restored quotation marks and added a browser assertion using the Andalusian alternate name.

## 3. Initial Visual Audit

- The baseline used 79 distinct authored hexadecimal values across screen styles and repeated near-identical greens for borders and panel backgrounds. Dark and light states used separate ad hoc hover and focus rules. The typography defined H1–H3 with other levels styled locally.
- Search controls, chips, pagination, alerts and photo credits used unrelated heights and margins. The directory search label was visually hidden. Cards, page introductions and data panels used different padding and border treatments. Photo frames used multiple near-identical ratio values.
- The ten-width baseline showed no page overflow. Comparison already used a dedicated horizontal scroll area. The retained mobile navigation application structure and scroll behavior supported the design foundation without a layout rewrite.
- Axe reported three rule types across five baseline scans. A description list contained regional metadata outside its definition, seven diagram controls at each of two widths omitted the visible number from their accessible names, and two care citations had insufficient target spacing.

## 4. Final Color System

All eleven proposed foundation colors retain their supplied values.

| Primitive or state token | Hex | Semantic use |
| --- | --- | --- |
| `--palette-moss` | `#15291F` | `--surface-brand`, main navigation and dark actions |
| `--palette-forest` | `#354D3B` | `--surface-editorial`, `--text-link`, `--focus-ring` |
| `--palette-sage` | `#A6AE98` | `--border-on-dark` |
| `--palette-moonlight` | `#F2F0E6` | `--surface-soft` and `--text-inverse` |
| `--palette-gold` | `#B89B65` | `--accent` |
| `--palette-paper` | `#FAF9F4` | `--surface-page` |
| `--palette-ink` | `#202C24` | `--text-primary` |
| `--palette-muted` | `#59655B` | `--text-muted` |
| `--palette-border` | `#D5D8CB` | `--border-subtle` |
| `--palette-dark` | `#101D16` | `--surface-dark` |
| `--palette-light` | `#E9EBE1` | `--surface-muted` and `--text-inverse-muted` |
| `--palette-border-strong` | `#6B786B` | `--border-control` |
| `--palette-wheat` | `#E5D3AB` | `--text-inverse-accent` and `--focus-ring-inverse` |
| `--palette-gold-hover` | `#C8AE78` | `--accent-hover` |
| `--divider-on-dark` | `#F2F0E638` | Translucent structural divider |
| `--hover-on-dark` | `#F2F0E61A` | Dark-context hover |
| `--status-success-text` / `--status-success-surface` | `#24533D` / `#DCEBDD` | Positive feedback pair |
| `--status-warning-text` / `--status-warning-surface` | `#684515` / `#F4E8CE` | Warning pair |
| `--status-error-text` / `--status-error-surface` | `#8C3D34` / `#F5E6E2` | Error pair |
| `--shadow-popover` | `#101D1626` | Translucent overlay shadow color |

The stronger border improves control boundaries and wheat improves inverse focus and accent readability. Antique gold and sage remain accent colors on light surfaces. The photograph wash derives from the dark palette, and coat swatches and scientific diagram colors remain unchanged. The contrast checker validated 17 relevant token pairs. Normal text and status pairs meet or exceed 4.5:1, and measured control boundaries and focus colors meet or exceed 3:1. [Color specifications and examples](DESIGN_SYSTEM.md)

## 5. Typography System

Cormorant Garamond remains the display font, with Georgia and serif fallbacks. DM Sans remains the body font, with system-ui and sans-serif fallbacks. Both come from the existing Fontsource packages. The system uses 400, 500, 600 and 700 weight roles, including existing italic editorial emphasis.

| Role | Range or size | Line height |
| --- | --- | --- |
| Display hero | 3.25–8.5rem, up to 6rem in the narrow variant | .98 |
| H1 | 2.75–6.25rem | .98 |
| H2 | 2.125–4rem | 1.08 |
| H3 | 1.625–2.25rem | 1.08 |
| H4 | 1.3125–1.625rem | 1.08 |
| H5 / H6 | 1.125rem / 1rem | 1.08 |
| Body / Lead | 1rem / 1.0625–1.25rem | 1.65 |
| Small / Caption / Eyebrow | .875rem / .8125rem / .75rem | 1.5 |

Headings use fluid clamp values where size changes across viewports and wrap long names. Research and educational text uses a 72ch measure. Search labels and metadata are more legible and citations remain underlined.

## 6. Spacing and Layout System

The rem scale maps to 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 and 128px at the default font size. Standard content is 78rem, wide comparison content is up to 90rem and article content is 72ch. Responsive side gutters range from 16 to 80px. Section spacing uses `clamp(3rem, 6.5vw, 6rem)`. Shared panels use 16–24px padding and content grids use 16–32px gaps.

The existing 940px, 720px and 540px breakpoints remain. The mobile dropdown now scrolls within the available screen height. Comparison scroll stays inside its own region. Hero copy, card grids, filters, and comparison cells wrap without horizontal page overflow.

## 7. Reusable UI Improvements

- Buttons share height, padding, line height, rounded edges, and hover, focus, active and disabled states. Primary, secondary, outline, gold accent, text and icon variants preserve existing native link/button semantics. The fact shuffle retains its existing busy label and announces the busy attribute.
- Native search and select controls share the 48px size, readable border, visible labels and solid placeholder foreground. Filter and comparison selects use the same arrow pattern. Pagination uses the secondary variant and status returns to the existing catalog action.
- Breed, guide, fact, daily, and coat information cards use shared paper or soft surfaces and restrained outlines. Page introductions and section headings use the same spacing and typography roles. The cards retain their existing links, credits, findings and descriptions.
- Loading, error and no-results feedback shares one presentation system. The common empty-state component covers the breed directory and comparison. A warning-style notice communicates catalog recovery in the footer.
- Photographs retain native dimensions, focal points, responsive candidates, alt text and captions. The card and gallery ratio is 3:2, comparison and editorial profiles use 5:3, and article figures use 3:1 or 2:1. Existing hero frames retain their geometry, and photo placeholders use a quiet flat surface.
- The new CSS layer retains the existing GSAP module and cleanup. CSS transitions use 160ms or 360ms on implemented quick states and images. A 240ms standard token is available. Reduced motion still suspends sustained animation.

## 8. Accessibility Report

**Automated accessibility.** Axe-core 4.14.1 ran WCAG 2.0 and 2.1 A/AA and WCAG 2.2 AA rules on twenty desktop and mobile route states. The final run reported zero violations. The three baseline findings were fixed with valid definition-list structure, number-first anatomy control names, and larger, spaced citation targets.

**Keyboard and visual review.** Browser-driven keyboard checks verified entry, a visible search focus outline, Escape dismissal and focus return for desktop search and mobile or tablet navigation. Controls expose visible labels, the anatomy markers have unique numbered accessible names, and the compact illustrated markers have equivalent larger labelled controls. Existing browser checks verified photo alternative text and fallbacks, labelled states and reduced motion. The manual before-and-after review inspected hierarchy, controls, text and framing against actual bundled imagery. [Contrast results](../.qa/phase-03/contrast.json)

Automated and keyboard evidence is based on Brave/Chromium on Windows. A dedicated screen-reader, OS high-contrast mode and cross-browser audit remain untested. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [axe-core](https://www.deque.com/axe/axe-core/)

## 9. Responsive Verification

All requested viewports passed. The tested areas were home, directory, a complete breed profile, a missing-photo profile, comparison, anatomy, coats, care, behaviour, history, facts, about and the catch-all page. The suite checked document overflow, clipped headline and control text, route links, and browser errors. Additional menu and search tests checked focus and dismissal.

| Width × height | Route states passed |
| --- | ---: |
| 320 × 720 | 13 |
| 360 × 800 | 13 |
| 390 × 844 | 13 |
| 540 × 960 | 13 |
| 768 × 1024 | 13 |
| 820 × 1180 | 13 |
| 1024 × 768 | 13 |
| 1280 × 800 | 13 |
| 1440 × 960 | 13 |
| 1920 × 1080 | 13 |

The catch-all skip link triggered a false positive in the first baseline link scan. The final harness excludes valid same-document fragments. Comparison still scrolls within its own table container. No page overflow, clipped heading, or broken internal route was reproduced in the final matrix.

## 10. Files Created

| Path | Purpose |
| --- | --- |
| `docs/DESIGN_SYSTEM.md` | Authoring guide and implementation examples for the Phase 3 foundations. |
| `docs/PHASE_03_REPORT.md` | Phase status, changes, verification evidence and Phase 4 handoff. |
| `.qa/phase-03-watch.mjs` | Reversible React HMR and native Node listener-restart check. |
| `.qa/phase-03-files.mjs` | Preserved file fingerprints and production bundle measurements. |
| `.qa/phase-03-verification.mjs` | API, Atlas, six-model, bundling and security checks. |
| `.qa/phase-03-visual.mjs` | Route, viewport, keyboard, screenshot and accessibility checks. |
| `.qa/phase-03-contrast.mjs` | Contrast calculation for 17 token pairs. |
| `.qa/phase-03/baseline-metrics.json` | Before measurements for styles and bundles. |
| `.qa/phase-03/final-metrics.json` | After measurements for styles and bundles. |
| `.qa/phase-03/fingerprints.json` | Preservation baseline for 377 local files. |
| `.qa/phase-03/source-inventory.json` | Source snapshot used to enumerate modified files. |
| `.qa/phase-03/contrast.json` | Computed contrast and minimum per pair. |
| `.qa/phase-03/baseline/verification.json` | Baseline route matrix, overflow geometry and axe findings. |
| `.qa/phase-03/final/verification.json` | Final route matrix, interaction evidence and axe results. |
| `.qa/phase-03/review.png` | Before-and-after contact sheet for visual review. |

Section 15 lists every baseline and final screenshot. QA files are local evidence under the existing ignored path.

## 11. Files Modified

| Path | Change |
| --- | --- |
| `client/src/components/breeds/BreedFilters.jsx` | Applies the shared form treatment to filter and sort selects. |
| `client/src/components/breeds/BreedPagination.jsx` | Applies the shared secondary button to pagination and preserves disabled behavior. |
| `client/src/components/breeds/BreedResults.jsx` | Uses the shared empty state and restores search query quotation marks. |
| `client/src/components/breeds/BreedSearch.jsx` | Shows the search label and applies the shared input and icon styles. |
| `client/src/components/breeds/BreedStats.jsx` | Moves regional measurement metadata inside the corresponding definition. |
| `client/src/components/home/ClosingCallout.jsx` | Applies the gold action on the contrasting editorial surface. |
| `client/src/components/home/FeaturedBreeds.jsx` | Applies shared primary and outline action styles. |
| `client/src/components/home/Hero.jsx` | Applies the gold and inverse outline styles to existing hero actions. |
| `client/src/components/layout/Footer.jsx` | Applies the shared status notice to the catalog recovery indicator. |
| `client/src/components/layout/GlobalSearch.jsx` | Uses the shared search input and icon button classes. |
| `client/src/components/layout/MobileMenu.jsx` | Applies the shared menu action within the dark navigation. |
| `client/src/components/layout/Navbar.jsx` | Applies the shared header action and search and menu icon styles. |
| `client/src/components/ui/CatalogStatus.jsx` | Adds EmptyState and standardizes existing loading and failure presentation. |
| `client/src/components/ui/Photo.jsx` | Applies the shared caption style and preserves image source and fallback logic. |
| `client/src/pages/About.jsx` | Applies the shared primary action on About. |
| `client/src/pages/Anatomy.jsx` | Adds numbered marker names and updates pressed-state cues. |
| `client/src/pages/Compare.jsx` | Uses the shared empty state, selects and button variants in the wide comparison layout. |
| `client/src/pages/Facts.jsx` | Uses the shared primary button and indicates the shuffle request's busy state. |
| `client/src/pages/NotFound.jsx` | Applies the shared primary action on the catch-all page. |
| `client/src/styles/components/breed-cards.css` | Standardizes card surfaces, edges, photo ratio and typography. |
| `client/src/styles/components/footer.css` | Maps footer colors, spacing, status and links to shared roles. |
| `client/src/styles/components/mobile-menu.css` | Lets the bounded mobile menu scroll and applies inverse styling. |
| `client/src/styles/components/navigation.css` | Unifies header controls, navigation focus, overlay, surface and spacing. |
| `client/src/styles/components/page-intro.css` | Aligns introduction measure, surfaces and spacing. |
| `client/src/styles/components/search.css` | Unifies the search popover dimensions, spacing and surfaces. |
| `client/src/styles/components/section-heading.css` | Applies shared headings, label and spacing roles. |
| `client/src/styles/components/status.css` | Standardizes loading, error, empty and notice states with reduced-motion support. |
| `client/src/styles/components/ui.css` | Defines shared buttons, fields, icon controls, and photo presentation. |
| `client/src/styles/global.css` | Applies semantic text, page background, anchors, wrappers and focus. |
| `client/src/styles/pages/breed-directory.css` | Aligns filter, search and result spacing and consolidates pagination styling. |
| `client/src/styles/pages/breed-profile.css` | Aligns measurement, gallery and quick-data surfaces, spacing and image ratio. |
| `client/src/styles/pages/compare.css` | Aligns comparison selectors, table, wrappers and photo treatment. |
| `client/src/styles/pages/home-hero.css` | Refines the hero wash and text rhythm while retaining the existing crop. |
| `client/src/styles/pages/home-sections.css` | Applies shared spacing and color roles across home sections. |
| `client/src/styles/pages/learning.css` | Aligns education cards, photos, diagram states, citations and fact panels. |
| `client/src/styles/responsive.css` | Uses shared sizing and spacing in the existing mobile and tablet layouts. |
| `client/src/styles/typography.css` | Defines H1–H6, display, lead, metadata and editorial type roles. |
| `client/src/styles/variables.css` | Defines the palette, semantic roles, typography, spacing, motion and sizing. |
| `scripts/browser-check.mjs` | Extends regression checks for search results, sorting and six anatomy panels. |
| `README.md` | Documents Windows watcher recovery and links the design guide. |
| `docs/ARCHITECTURE.md` | Documents the token layer and shared form, photo and status components. |

## 12. Files Deleted

No project files were deleted. Replaced role names and duplicate CSS declarations were removed after checking their JSX consumers and completing responsive regression tests. The unified rules supersede the old button names, duplicate control and card declarations, the visually hidden search label rule, and the redundant base figure margin.

## 13. Dependency Changes

No project dependency additions, removals, upgrades, or new lockfile entries. The baseline and final `npm audit` reported zero vulnerabilities. Downloaded axe-core 4.14.1 into a temporary QA directory and supplied it to Playwright using `EQUIRA_AXE_PATH`. It stays outside the workspace dependency graph and browser production bundle.

## 14. Final Project Structure

~~~text
client/src/
  components/layout/       Navbar, MobileMenu, Footer, GlobalSearch, Brand
  components/ui/           Photo, PhotoCredit, Sources, PageIntro, CatalogStatus
  components/{home,breeds,compare,learning}/
  pages/, hooks/, services/, animations/
  styles/
    main.css, reset.css, variables.css, global.css, typography.css
    components/, pages/, responsive.css
server/src/                Native Node entry, configuration, routes, models, services
shared/                    Original catalog, photos, research and measurement data
scripts/                   Browser regression, API and measurement tests
.qa/phase-03/              Local screenshots, measurements and QA evidence
docs/                      Architecture, design system and phase reports
~~~

Root package and deployment configuration retain the native JavaScript entry points, existing Vite proxy and Vercel route fallback.

## 15. Visual Evidence

The review compared 40 baseline captures with 40 final captures. Fonts, content, and available local photos settled before the snapshots. Visual capture used real API responses and intentionally blocked external images to keep the fallback comparison reproducible. The independent browser suite also checked existing photograph links and credits.

The final captures show a more legible hierarchy, consistent control heights and borders, shared card surfaces, distinct loading and error states, and retained horse framing. A first mobile error capture cut off the bottom of the panel. The final screenshot captures the full error and loading pages. The route matrix found no corresponding layout clipping. [Before-and-after contact sheet](../.qa/phase-03/review.png)

| Width | View or state | Baseline | Final |
| ---: | --- | --- | --- |
| 1440 | Anatomy | [1440-anatomy.png](../.qa/phase-03/baseline/1440-anatomy.png) | [1440-anatomy.png](../.qa/phase-03/final/1440-anatomy.png) |
| 1440 | Horse Behaviour | [1440-behaviour.png](../.qa/phase-03/baseline/1440-behaviour.png) | [1440-behaviour.png](../.qa/phase-03/final/1440-behaviour.png) |
| 1440 | Horse Care | [1440-care.png](../.qa/phase-03/baseline/1440-care.png) | [1440-care.png](../.qa/phase-03/final/1440-care.png) |
| 1440 | Coat Colours | [1440-coats.png](../.qa/phase-03/baseline/1440-coats.png) | [1440-coats.png](../.qa/phase-03/final/1440-coats.png) |
| 1440 | Comparison | [1440-compare.png](../.qa/phase-03/baseline/1440-compare.png) | [1440-compare.png](../.qa/phase-03/final/1440-compare.png) |
| 1440 | Breed directory | [1440-directory.png](../.qa/phase-03/baseline/1440-directory.png) | [1440-directory.png](../.qa/phase-03/final/1440-directory.png) |
| 1440 | Horse Facts | [1440-facts.png](../.qa/phase-03/baseline/1440-facts.png) | [1440-facts.png](../.qa/phase-03/final/1440-facts.png) |
| 1440 | History | [1440-history.png](../.qa/phase-03/baseline/1440-history.png) | [1440-history.png](../.qa/phase-03/final/1440-history.png) |
| 1440 | Home | [1440-home.png](../.qa/phase-03/baseline/1440-home.png) | [1440-home.png](../.qa/phase-03/final/1440-home.png) |
| 1440 | Missing-photo profile | [1440-missing-photo.png](../.qa/phase-03/baseline/1440-missing-photo.png) | [1440-missing-photo.png](../.qa/phase-03/final/1440-missing-photo.png) |
| 1440 | Complete profile | [1440-profile.png](../.qa/phase-03/baseline/1440-profile.png) | [1440-profile.png](../.qa/phase-03/final/1440-profile.png) |
| 1440 | Global search | [1440-search.png](../.qa/phase-03/baseline/1440-search.png) | [1440-search.png](../.qa/phase-03/final/1440-search.png) |
| 390 | Anatomy | [390-anatomy.png](../.qa/phase-03/baseline/390-anatomy.png) | [390-anatomy.png](../.qa/phase-03/final/390-anatomy.png) |
| 390 | Horse Behaviour | [390-behaviour.png](../.qa/phase-03/baseline/390-behaviour.png) | [390-behaviour.png](../.qa/phase-03/final/390-behaviour.png) |
| 390 | Horse Care | [390-care.png](../.qa/phase-03/baseline/390-care.png) | [390-care.png](../.qa/phase-03/final/390-care.png) |
| 390 | Coat Colours | [390-coats.png](../.qa/phase-03/baseline/390-coats.png) | [390-coats.png](../.qa/phase-03/final/390-coats.png) |
| 390 | Comparison | [390-compare.png](../.qa/phase-03/baseline/390-compare.png) | [390-compare.png](../.qa/phase-03/final/390-compare.png) |
| 390 | Breed directory | [390-directory.png](../.qa/phase-03/baseline/390-directory.png) | [390-directory.png](../.qa/phase-03/final/390-directory.png) |
| 390 | Error feedback | [390-error.png](../.qa/phase-03/baseline/390-error.png) | [390-error.png](../.qa/phase-03/final/390-error.png) |
| 390 | Horse Facts | [390-facts.png](../.qa/phase-03/baseline/390-facts.png) | [390-facts.png](../.qa/phase-03/final/390-facts.png) |
| 390 | History | [390-history.png](../.qa/phase-03/baseline/390-history.png) | [390-history.png](../.qa/phase-03/final/390-history.png) |
| 390 | Home | [390-home.png](../.qa/phase-03/baseline/390-home.png) | [390-home.png](../.qa/phase-03/final/390-home.png) |
| 390 | Loading feedback | [390-loading.png](../.qa/phase-03/baseline/390-loading.png) | [390-loading.png](../.qa/phase-03/final/390-loading.png) |
| 390 | Navigation menu | [390-menu.png](../.qa/phase-03/baseline/390-menu.png) | [390-menu.png](../.qa/phase-03/final/390-menu.png) |
| 390 | Missing-photo profile | [390-missing-photo.png](../.qa/phase-03/baseline/390-missing-photo.png) | [390-missing-photo.png](../.qa/phase-03/final/390-missing-photo.png) |
| 390 | Complete profile | [390-profile.png](../.qa/phase-03/baseline/390-profile.png) | [390-profile.png](../.qa/phase-03/final/390-profile.png) |
| 390 | Global search | [390-search.png](../.qa/phase-03/baseline/390-search.png) | [390-search.png](../.qa/phase-03/final/390-search.png) |
| 820 | Anatomy | [820-anatomy.png](../.qa/phase-03/baseline/820-anatomy.png) | [820-anatomy.png](../.qa/phase-03/final/820-anatomy.png) |
| 820 | Horse Behaviour | [820-behaviour.png](../.qa/phase-03/baseline/820-behaviour.png) | [820-behaviour.png](../.qa/phase-03/final/820-behaviour.png) |
| 820 | Horse Care | [820-care.png](../.qa/phase-03/baseline/820-care.png) | [820-care.png](../.qa/phase-03/final/820-care.png) |
| 820 | Coat Colours | [820-coats.png](../.qa/phase-03/baseline/820-coats.png) | [820-coats.png](../.qa/phase-03/final/820-coats.png) |
| 820 | Comparison | [820-compare.png](../.qa/phase-03/baseline/820-compare.png) | [820-compare.png](../.qa/phase-03/final/820-compare.png) |
| 820 | Breed directory | [820-directory.png](../.qa/phase-03/baseline/820-directory.png) | [820-directory.png](../.qa/phase-03/final/820-directory.png) |
| 820 | Horse Facts | [820-facts.png](../.qa/phase-03/baseline/820-facts.png) | [820-facts.png](../.qa/phase-03/final/820-facts.png) |
| 820 | History | [820-history.png](../.qa/phase-03/baseline/820-history.png) | [820-history.png](../.qa/phase-03/final/820-history.png) |
| 820 | Home | [820-home.png](../.qa/phase-03/baseline/820-home.png) | [820-home.png](../.qa/phase-03/final/820-home.png) |
| 820 | Navigation menu | [820-menu.png](../.qa/phase-03/baseline/820-menu.png) | [820-menu.png](../.qa/phase-03/final/820-menu.png) |
| 820 | Missing-photo profile | [820-missing-photo.png](../.qa/phase-03/baseline/820-missing-photo.png) | [820-missing-photo.png](../.qa/phase-03/final/820-missing-photo.png) |
| 820 | Complete profile | [820-profile.png](../.qa/phase-03/baseline/820-profile.png) | [820-profile.png](../.qa/phase-03/final/820-profile.png) |
| 820 | Global search | [820-search.png](../.qa/phase-03/baseline/820-search.png) | [820-search.png](../.qa/phase-03/final/820-search.png) |

## 16. Testing Results

Command results apply to Windows with Node 24.18.0 and npm 11.16.0. Baseline application checks and the 207-breed sweep completed before the first design edit.

| Command or check | Result | Evidence |
| --- | --- | --- |
| `Get-CimInstance Win32_Process`, `Get-NetTCPConnection` and targeted console Ctrl+C | PASS | Identified the previous job and freed ports 3001 and 5173. |
| `rg` source and dependency inspection, `npm ls`, `node --version`, `npm --version` | PASS | Active application source uses JavaScript, JSX and native Node. No active `tsx`, `src/index.ts`, or Tailwind application configuration. |
| `npm ci` | PASS | In-place installation of 281 packages and audit of 285 completed. |
| `npm run check` | PASS | Baseline and final source checks passed. |
| `npm run lint` | PASS | Baseline and final ESLint ended cleanly. |
| `npm test` | PASS | All 16 tests passed before and after. Includes validation, rate limits, CORS, Helmet, API recovery, preview and measurements. |
| `npm run build` | PASS | Native server syntax validation and Vite production build passed before and after. |
| `npm audit` | PASS | Zero vulnerabilities reported before and after. |
| `npm run dev` | PASS | The initial and final starts served Vite on 5173 and the native API on 3001. |
| `node .qa/phase-03-watch.mjs` | PASS | React HMR updated and reverted without a page reload. Both native Node file events restarted the API and restored Atlas health. |
| `npm start` with `NODE_ENV=production` and `PORT=3004` | PASS | Native production startup and database-backed API routes passed. |
| `npm run start:preview` and a PowerShell empty-variable attempt | FAIL | The package has no script by that name. Assigning an empty shell variable removed the override, so the workspace configuration selected Atlas. The test-only process environment below verified the intended preview path. |
| `node --input-type=module` launching `server/src/index.js` with an explicit empty `MONGODB_URI` in the child process and `PORT=3104` | PASS | Health and breed listing reported preview mode on the final build, with 207 bundled breeds. |
| `node .qa/phase-03-verification.mjs` | PASS | All 14 endpoints passed on the native API, through Vite, and on the production-mode API. All six model indexes and the complete Atlas fingerprint passed. |
| `npm run test:browser` | PASS | Search, both sort directions, filters, pagination, sharing comparison selections, six anatomy systems, coats, facts, articles, credits, fallbacks, outage recovery and reduced motion. The suite checks global navigation, mobile navigation, controls, all route templates and the catch-all. |
| `npm run test:browser -- --all-breeds` | PASS | All 207 profiles and 207 cards rendered in both sweeps. The browser suites recorded zero application console errors and warnings. |
| `npm pack axe-core@4.14.1` and temporary extraction | PASS | Scanner made available outside the repository and production bundle. |
| `node .qa/phase-03-visual.mjs baseline` | FAIL | The capture completed and recorded three baseline accessibility failures. The first same-document link check also reported a false positive. |
| `node .qa/phase-03-visual.mjs final` | PASS | All 130 route/viewport checks passed. Twenty axe scans reported zero violations. Desktop, tablet and mobile evidence captured. |
| `node .qa/phase-03-contrast.mjs` | PASS | All 17 text, border and focus pairs reached their selected thresholds. |
| `node .qa/phase-03-files.mjs baseline` and `final` | PASS | All 377 preserved file hashes matched. The production copy of every bundled WebP matched its source asset. |
| Production bundle and Vite config checks | PASS | No checked credentials in browser output. Only the two approved Vite variables are public. The filesystem scope, invalid public URL rejection, 217-URL sitemap and robots directive passed. |
| Intentional process shutdown and `Get-NetTCPConnection` on 3001, 5173, 3004 and 3104 | PASS | All Phase 3 verification listeners released their ports. |
| Screen reader, OS high contrast, Safari and Firefox | NOT TESTED | Final keyboard, axe and visual evidence use Windows Brave/Chromium. |
| External account administration and Git history | NOT TESTED | Cloudinary key status needs account access. No Git metadata is available. |

## 17. Before and After Comparison

| Measure | Technical baseline | Final |
| --- | ---: | ---: |
| Production CSS, bytes | 26,703 | 39,047 |
| Production CSS, gzip bytes | 6,793 | 7,903 |
| Production JavaScript, bytes across 17 chunks | 459,650 | 460,444 |
| Production JavaScript, gzip bytes | 156,895 | 157,132 |
| CSS source files | 21 | 21 |
| JSX modules | 47 | 47 |
| Named JSX components | 56 | 57 |
| Distinct CSS custom properties | 14 | 122 |
| Distinct authored CSS hex values | 79 | 23 |
| Automated Node tests | 16 passing | 16 passing |
| Bundled breeds / Atlas breeds | 207 / 207 | 207 / 207 |
| Media records / bundled image files | 202 / 43 | 202 / 43 |
| Preserved local files | 377 captured | 377 matched |
| Atlas breed document fingerprint | Matches Phase 2 | Matches Phase 2 |
| Axe rule types / affected baseline scans | 3 / 5 | 0 / 0 |

The CSS increase adds semantic aliases, responsive typography, and shared variants and states. There are 105 root declarations and 17 distinct component-local properties. All authored hex values in the final CSS are centralized in `variables.css`. Shared controls, focus treatments, photo ratios and status styling remove repeated declarations. The only additional named component is `EmptyState`. JavaScript gzip size increased by 237 bytes. [Baseline measurements](../.qa/phase-03/baseline-metrics.json) · [Final measurements](../.qa/phase-03/final-metrics.json)

## 18. Remaining Issues and Blockers

- Forty-five missing breed photographs and three Pexels supporting URLs with historical HTTP 403 remain deferred to Phase 6. The placeholders, local photographs, credit and licensing records remain intact.
- Git history is unavailable. Account owners can verify the legacy Cloudinary key and rotate previously shared credentials using the documented process. [Phase 1 manual rotation](PHASE_01_REPORT.md#manual-rotation)
- The design pass added wheat and stronger input borders for contrast, chose 390px, 820px and 1440px for screenshot evidence, and used Brave/Chromium for verification. The ten-width layout check and the independent browser sweep covered their specified scopes. External photo requests were blocked only for the visual captures so that placeholder and focal-point comparisons used repeatable inputs.
- Major navigation, homepage and catalog layouts and the cinematic animation redesign remain deferred to their named phases. This scope implements their reusable foundations.
- The dev server was verified on the original ports. Windows npm can still show its batch-termination prompt on Ctrl+C. The Phase 3 verification services released their ports when stopped.

## 19. Updated Startup Instructions

From the workspace root with Node.js 24 and npm.

~~~powershell
npm ci
npm run dev
~~~

The frontend is available on port 5173 and the API on port 3001. Set `EQUIRA_FRONTEND_PORT` and `PORT` for intentionally alternate ports. Blank `MONGODB_URI` serves the bundled catalog in development.

~~~powershell
npm run check
npm run lint
npm test
npm run build
npm audit
npm run test:browser
npm run test:browser -- --all-breeds
~~~

Run browser tests with the dev servers active. The production API requires `MONGODB_URI` and `CLIENT_ORIGIN` in its private runtime configuration. Build the static `client/dist/` artifact with `npm run build` and serve it with the existing SPA fallback. The production API starts with these PowerShell commands.

~~~powershell
$env:NODE_ENV = 'production'
npm start
~~~

If Windows shows an old `tsx` error or a port collision, inspect `Get-NetTCPConnection -State Listen -LocalPort 3001,5173 -ErrorAction SilentlyContinue` and check the terminal that owns the confirmed EQUIRA job. Press Ctrl+C in that terminal and answer Y if npm prompts. Check the ports again before running the clean install and starting the new session. [README](../README.md)

## 20. Phase 4 Handoff

The Phase 3 foundation is ready for an independent review and the next authorized phase. `Layout.jsx` composes `Navbar`, route content, and `Footer`. `MobileMenu` and its toggle share the same configured route items as desktop. `GlobalSearch` handles focus and submits into the existing directory query. The footer holds Explore, Learn, and EQUIRA link groups and catalog connection status. The header links to Home, Breeds, Learn, Compare, and About. Learn exposes Anatomy, Horse Care, Behaviour, History, Coat Colours, and Horse Facts.

Navigation collapses at 940px. The narrow header hides the Explore Breeds link at 540px and keeps search and mobile navigation available. The tested mobile menu scrolls when its content exceeds the viewport. Focus indicators, icon and outline buttons, the input control, spacing scale, inverse colors, and soft surfaces are available for the next design.

Review the relative prominence of the Breeds link and Explore Breeds action, how the Learn list groups on small screens, and footer link hierarchy during Phase 4. Keep the existing route, search, keyboard, and recovery contracts. [Architecture guide](ARCHITECTURE.md) · [Design system](DESIGN_SYSTEM.md)
