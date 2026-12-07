# EQUIRA Phase 4 Report

Navigation & Global Layout · 7 December 2026

## 1. Phase Status

**PARTIALLY COMPLETE · 97.6% verified · 41 of 42 acceptance criteria passed.** Implementation and regression verification are complete. A fresh start on unoccupied default ports remains untested because the original EQUIRA development job was already healthy there.

| Acceptance criteria | Pass | Fail | Not tested |
| --- | ---: | ---: | ---: |
| 42 total | 41 | 0 | 1 |

## 2. Baseline Verification and Technical Repairs

The Phase 1 and Phase 3 reports, architecture, design system and Phase 3 contact sheet were reviewed before implementation. The Phase 2 report in the workspace contained one blank character at intake and differed from the archived Phase 3 checksum for that file. Its surviving browser evidence and Atlas baseline were available under `.qa/phase-02/`. All historical files were preserved as found.

The initial lint, 16 Node tests, production build, dependency audit and Brave browser regression passed. A first browser run overlapped the watcher probe and timed out on a profile transition. The isolated baseline browser rerun passed. The existing development job served healthy services at 5173 and 3001. A second launch hit the existing API listener. The same root command started a fresh job on 5184 and 3104 without interrupting the original services. Reversible probes demonstrated React HMR without reloading the page and native Node watch replacing the API listener and returning to Atlas health.

Phase 3 had no `npm run start:preview` command. The native Node launcher now selects bundled mode by setting development mode and an empty MongoDB URI inside its own process before serving. Windows health returned `ok` and `preview`, and two paged reads returned all 207 slugs. The startup regression supplied conflicting inherited database and production values. The ordinary production entry point retained its database and origin validation.

## 3. Initial Navigation Audit

The 81px desktop and 69px compact headers were relative-positioned. The 940px breakpoint collapsed links into a disclosure. The desktop navigation repeated Breeds as a separate Explore Breeds action, and the Learn dropdown presented all six subjects in one list. Compact navigation allowed the page behind it to remain interactive. Search submitted to the directory and provided no preview of the matches. The footer had an incomplete Learn group and treated local preview as a status badge. The application-wide loading boundary could replace the shell while a lazy route loaded.

## 4. Desktop Navigation Redesign

The 80px sticky masthead uses a shared three-column wrapper with the existing horse mark and EQUIRA wordmark, centered navigation, and a labelled search action. The shared navigation definitions retain Home, Breeds, Learn, Compare, and About. Breeds remains active on profiles and Learn remains active on educational routes. Current pages retain programmatic link state and visible route indicators.

## 5. Learn Mega Menu

Understanding Horses groups Anatomy, Behaviour and Coat Colours. Knowledge & Care groups Horse Care, History and Horse Facts. The paper panel places concise, source-page-derived descriptions alongside the six links. A click, Enter or Space opens it. Escape returns focus to Learn. A click outside, keyboard focus leaving the disclosure, a route selection or a breakpoint crossing dismisses it. The menu is arranged in two columns above 940px and shares its grouped links with the compact drawer. The optional navigation photograph was omitted to give the six descriptions the full panel width.

## 6. Mobile Navigation

At 940px and below, the 64px header retains the brand, Search and Menu. A native modal drawer presents the five destinations in editorial type. The two Learn groups expand within the drawer. Its height follows the dynamic viewport and uses safe-area padding. The drawer scrolls independently on short and landscape viewports. The modal blocks background focus, maintains a single scroll lock and restores the original page position and focus. The close control stays available inside the drawer. At the desktop breakpoint, an open drawer closes and focus moves to the visible search control.

## 7. Global Search

Search opens with a labelled field, close control and three names from the catalog. After 180ms, a nonblank query reaches the existing breed directory endpoint, with up to five public matches and available origins. The API retains its name, alias, case and accent matching. Superseded requests are aborted. A live status announces matching counts, loading, an empty result or a recoverable error. Retry reuses the normal request and focus returns to the input. View all results and Enter in the input use the existing `/breeds?q=…` URL. Result links and Arrow Up or Down provide direct profile access. Result rows use text and do not add a new photograph surface.

## 8. Footer Redesign

The footer uses the dark design-system surface and consistent brand lockup. Explore links to Home, the directory and Compare. Learn contains all six educational links. EQUIRA links to About and the existing credited photography section. The grid becomes two columns on tablet and stacks on narrow screens. The bottom row retains a quiet bundled-preview label and a visible recovery notice when catalog access fails.

## 9. Global Layout Improvements

The shell keeps one main landmark and puts the lazy-page fallback inside it. Shared 78rem containers and fluid gutters align masthead, standard content and footer. The 90rem comparison width and 72ch reading measure still apply. A flexible main row keeps the footer at the bottom of short pages. Shared scroll padding keeps anchor headings clear of the sticky header. New paths focus main and go to the top, query-only changes retain scroll, and back and forward stay browser-managed. The navbar coordinates one active layer and releases it on route changes.

## 10. GSAP and Motion

The Learn and mobile motions complete in approximately 240ms, and search uses 220ms. The timelines use opacity, short vertical travel and restrained navigation staggers. Reversing a transition starts at its current progress. Closing the Learn disclosure removes its links from keyboard access immediately. The two modal surfaces keep their focus scope until dismissal completes, including when the preference changes mid-transition. Scoped GSAP cleanup reverts inline state. Reduced motion makes visibility changes immediate. GSAP remains in a separate production chunk.

## 11. Accessibility Report

Axe-core 4.14.1 reported zero violations across 25 scans, including desktop Learn, compact navigation, expanded Learn, search before input, populated search, and no results. Browser layout verification recorded zero application console errors or warnings.

Browser checks covered the skip link, visible focus, active links, Escape focus return, mobile drawer scrolling, modal Tab and Shift+Tab, search result arrows and the reduced-motion preference. Fourteen navigation token pairs passed the selected text, control and focus contrast thresholds. Chromium forced-colors emulation was exercised and captured. A dedicated screen-reader session and OS-level high-contrast session were **NOT TESTED**. The scans and keyboard checks record the states tested and do not establish whole-site WCAG conformance. [Contrast results](../.qa/phase-04/contrast.json) · [Automated evidence](../.qa/phase-04/final/verification.json)

## 12. Responsive and Cross-Browser Verification

The matrix used 320×720, 360×800, 390×844, 540×960, 768×1024, 820×1180, 939×900, 940×900, 941×900, 1024×768, 1280×800, 1440×960, 1920×1080, 2560×1440, and 844×390 for landscape. It exercised thirteen route types at each size plus closed navigation, expanded menus, and search states. The compact layout remains active at 940px, with desktop navigation at 941px.

Brave (Chromium), Playwright Firefox, and Playwright WebKit passed the navigation suite. The checks covered sticky alignment, compact drawer scrolling, focus, query changes, reduced motion and recovery. A Windows Firefox automation run crashed in a bulk locator read before its test was replaced with individual link assertions. The full Firefox suite passed on rerun. WebKit was tested on Windows. Physical Safari on Apple hardware was **NOT TESTED**.

Visual QA removed the vacant scrollbar strip around compact overlays and found a comparison table that propagated its width out of the shell under the responsive stress harness. A shrinkable grid column confines it to the existing comparison region. Review also tightened menu row spacing, shortened the search placeholder and captured taller mobile footer evidence to show the complete footer.

## 13. Files Created

| Path | Purpose |
| --- | --- |
| `client/src/animations/navigationMotion.js` | Reversible GSAP entrance and exit shared by navigation surfaces. |
| `client/src/components/layout/LearnMegaMenu.jsx` | Desktop educational disclosure and grouped links. |
| `client/src/components/layout/SiteDialog.jsx` | Native modal behavior, focus and scroll restoration. |
| `scripts/start-preview.mjs` | Bundled API launcher. |
| `scripts/navigation-check.mjs` | Cross-browser interaction and recovery regression checks. |
| `docs/NAVIGATION.md` | Navigation architecture, controls, routes and authoring guide. |
| `docs/PHASE_04_REPORT.md` | Completion report. |
| `.qa/phase-04/capture-baseline.mjs`, `.qa/phase-04/visual.mjs`, `.qa/phase-04/contact.mjs` | Capture, verify and compare screenshots and browser results. |
| `.qa/phase-04/contrast.mjs`, `.qa/phase-04/contrast.json` | Reproducible contrast tests and results. |
| `.qa/phase-04/files.mjs`, `.qa/phase-04/preservation.json`, `.qa/phase-04/historical-differences.json`, `.qa/phase-04/source-baseline.json`, `.qa/phase-04/source-changes.json` | Preservation hashes, historical discrepancy path and source inventory. |
| `.qa/phase-04/baseline-metrics.json`, `.qa/phase-04/final-metrics.json`, `.qa/phase-04/baseline/metrics.json`, `.qa/phase-04/final/verification.json` | Component and bundle sizes, initial header metrics, viewport geometry and axe results. |

Section 18 enumerates the screenshot paths. Local QA materials stay under the existing ignored QA directory.

## 14. Files Modified

| Path | Change |
| --- | --- |
| `package.json` | Adds the bundled preview and navigation test commands. |
| `client/src/App.jsx`, `client/src/components/layout/Layout.jsx` | Moves Suspense into the shell's main landmark and updates navigation focus and scrolling. |
| `client/src/components/layout/Navbar.jsx`, `client/src/components/layout/Brand.jsx`, `client/src/components/layout/navigation.js` | Refines masthead, brand variants, shared destinations and overlay coordination. |
| `client/src/components/layout/MobileMenu.jsx`, `client/src/components/layout/GlobalSearch.jsx`, `client/src/components/layout/Footer.jsx` | Rebuilds compact navigation, live search and footer content. |
| `client/src/hooks/useCatalog.js` | Adds debounced, abortable search through the existing request hook. |
| `client/src/styles/components/navigation.css`, `client/src/styles/components/mobile-menu.css`, `client/src/styles/components/search.css`, `client/src/styles/components/footer.css` | Applies scoped Moss & Moonlight presentation. |
| `client/src/styles/global.css`, `client/src/styles/variables.css`, `client/src/styles/responsive.css`, `client/src/styles/pages/breed-profile.css` | Adds shell layout and sticky offset, updates compact height and removes the superseded local anchor offset. |
| `scripts/api.test.mjs`, `scripts/browser-check.mjs` | Adds preview startup regression coverage and updates browser interaction selectors. |
| `README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md` | Records startup, navigation architecture, layout tokens and browser commands. |

## 15. Files Deleted

No pre-existing workspace file was deleted. The duplicate header CTA and superseded dropdown, search popover and footer selectors were replaced in their component files. Temporary browser probes were removed after diagnostics.

## 16. Dependency Changes

No dependency was added, removed or upgraded. The lockfile is unchanged. npm reported zero vulnerabilities in the baseline and final audits. Playwright Firefox and WebKit browser binaries were installed for QA, and axe-core 4.14.1 ran from the existing temporary QA directory.

## 17. Final Architecture

~~~text
App
  Layout
    Navbar
      Brand
      Desktop links and LearnMegaMenu
      SiteDialog with MobileMenu or GlobalSearch
    main
      Suspense and Outlet
    Footer
      Brand and shared footer link groups
~~~

GlobalSearch renders the existing request contract through `useCatalog.js` and `catalogApi.js`. Navigation and footer share `navigation.js`. Scoped component CSS uses the existing token layer and the 940px responsive threshold. Shared overlay animation lives under `animations/` and the editorial page-motion module continues to serve page content.

## 18. Visual Evidence

The baseline and final screenshots used Brave with fonts and visible imagery settled. External image requests were avoided for reproducible visual captures. The independent catalog browser tests exercised deployed image URLs and local fallback behavior. The before-and-after sheet and final inventory were inspected, including masthead alignment, footer spacing, focus and the drawer edge. [Before-and-after sheet](../.qa/phase-04/review.png) · [Final review sheet](../.qa/phase-04/final-review.png)

| Directory | Exact filenames |
| --- | --- |
| `.qa/phase-04/baseline/` | `1440-header.png`, `1440-learn.png`, `1440-search-initial.png`, `1440-search-results.png`, `1440-footer.png`; `820-header.png`, `820-learn.png`, `820-search-initial.png`, `820-search-results.png`, `820-footer.png`; `390-header.png`, `390-learn.png`, `390-search-initial.png`, `390-search-results.png`, `390-footer.png` |
| `.qa/phase-04/final/` desktop | `1440-header.png`, `1440-learn.png`, `1440-search-initial.png`, `1440-search-results.png`, `1440-search-empty.png`, `1440-footer.png`, `1440-sticky.png`, `1440-focus.png`, `1440-forced-colors.png`, `1440-directory.png`, `1440-profile.png`, `1440-compare.png`, `1440-anatomy.png` |
| `.qa/phase-04/final/` tablet | `820-header.png`, `820-menu.png`, `820-learn.png`, `820-search-initial.png`, `820-search-results.png`, `820-search-empty.png`, `820-footer.png`, `820-directory.png`, `820-profile.png`, `820-compare.png`, `820-anatomy.png` |
| `.qa/phase-04/final/` mobile | `390-header.png`, `390-menu.png`, `390-learn.png`, `390-search-initial.png`, `390-search-results.png`, `390-search-empty.png`, `390-footer.png`, `390-directory.png`, `390-profile.png`, `390-compare.png`, `390-anatomy.png` |

## 19. Testing Results

| Command or check | Result | Evidence |
| --- | --- | --- |
| `npm run check`, `npm run lint`, `npm test` | PASS | ESLint passed. All 17 automated Node tests passed. |
| `npm run build`, `npm audit` | PASS | Native server and Vite builds passed. Zero reported vulnerabilities. |
| `npm run dev` on occupied defaults | FAIL | The preflight correctly refused a second job while the original EQUIRA services remained healthy. |
| Default port inspection and health | PASS | The existing root development job and native watch process served 5173 and 3001. |
| Fresh default-port startup after releasing the listeners | NOT TESTED | The active EQUIRA job was preserved. |
| Fresh `npm run dev` on 5184 and 3104 | PASS | Both workspaces started and the Vite proxy returned Atlas health. |
| `node .qa/phase-03-watch.mjs` | PASS | Baseline HMR preserved the page. Native Node watch restarted and restored a healthy API on both source events. |
| `npm run start:preview` on 3105 and preview regression | PASS | Windows preview health and 207 bundled breed records. Preview read-only behavior also tested. |
| Production `npm start` on 3004 | PASS | Production validation and healthy Atlas-backed API. |
| `node .qa/phase-03-verification.mjs` | PASS | All 14 endpoints passed on the default API, Vite proxy and production API. Six model indexes, Atlas fingerprint, bundle redaction, allowed Vite keys and 217-URL sitemap passed. |
| `npm run test:browser` | PASS | Search, sorting, filters, pagination, comparison URLs, all six anatomy systems, coats, facts, guides, credits, catch-all, image fallback and API recovery. |
| `npm run test:browser -- --all-breeds` | PASS | 207 profiles and 207 directory cards. Zero application console errors and warnings in the completed sweep. |
| `npm run test:navigation` and engine runs | PASS | Brave, Firefox and WebKit passed keyboard navigation, overlay switching, viewport dismissal, query-only scroll, history and search recovery. |
| `node .qa/phase-04/visual.mjs` | PASS | 264 checks, 25 axe scans with zero violations, and 31 desktop, Learn, mobile and footer link activations. The Playwright console monitor recorded zero application errors or warnings. |
| `node .qa/phase-04/contrast.mjs` | PASS | Fourteen text, control and focus contrast comparisons. |
| `node .qa/phase-04/files.mjs baseline` and `final` | PASS | 471 preservation fingerprints matched. |
| `node .qa/phase-04/capture-baseline.mjs` and `node .qa/phase-04/contact.mjs` | PASS | Baseline metrics and final before-and-after evidence. |
| Verification process shutdown and listener inspection | PASS | Ports 3004, 3104, 3105 and 5184 were released. The original services stayed healthy on 3001 and 5173. |
| Physical Safari, dedicated screen reader, OS high contrast | NOT TESTED | Browser WebKit, keyboard, axe and browser forced-colors emulation provide the recorded evidence. |

An additional API rerun reached the rate limit while the full browser sweep was active. Both checks passed when run independently.

The returning endpoints were health, home, breed list, facets, breed options, breed lookup, breed detail, facts, random fact, articles, article detail, history, coat colours and media.

## 20. Security and Data Preservation

The local environment and examples remained byte-identical. The production browser output contained none of the checked private values, and Vite kept its two-key public allowlist. Backend tests passed for CORS, Helmet, rate limits, validation, read-only routes and configured database outages. The 207 bundled breeds, 207 live Atlas breed documents and unique slugs, 202 media records, 43 bundled photos, licensing and research matched their respective baselines. The public search renders plain React text and uses internal router destinations. The verification used read-only database access.

## 21. Before and After Comparison

| Measure | Baseline | Final |
| --- | ---: | ---: |
| Desktop and compact header height | 81px / 69px | 80px / 64px |
| Layout JSX modules / total JSX modules | 6 / 47 | 8 / 49 |
| Navbar source size | 2,299 bytes | 3,743 bytes |
| Global search source size | 789 bytes | 4,036 bytes |
| Footer source size | 1,186 bytes | 1,202 bytes |
| Production CSS | 39,047 bytes | 46,736 bytes |
| Production CSS gzip | 7,903 bytes | 9,039 bytes |
| Production JavaScript across 17 chunks | 460,444 bytes | 469,856 bytes |
| Production JavaScript gzip | 157,132 bytes | 159,853 bytes |
| Node tests | 16 passed | 17 passed |
| Route/viewport combinations | 130 from Phase 3 | 195 in Phase 4 |
| Axe scans | 20 from Phase 3 | 25 in Phase 4 |
| Bundled breeds / Atlas breeds / media / local photos | 207 / 207 / 202 / 43 | 207 / 207 / 202 / 43 |
| Phase 4 protected files | 471 captured | 471 matched |

## 22. Remaining Issues and Blockers

Forty-five photograph placeholders and three historically access-denied Pexels support links remain deferred to Phase 6. The account owner retains responsibility for the previously shared credential review and rotation and for verifying the legacy Cloudinary key. Git metadata is unavailable. No production deployment was performed. [Phase 1 rotation steps](PHASE_01_REPORT.md#manual-rotation)

The implementation retained 940px, used two native modal views, chose five text-only search matches, and omitted the optional Learn photograph. The existing default-port job was deliberately kept running. The startup check for a fresh job on free default ports remains untested. Dedicated screen-reader audio, OS high contrast and physical Safari remain untested.

## 23. Updated Startup Instructions

Install with `npm ci`. Start development with `npm run dev`. To use the bundled API, run `npm run start:preview` in one terminal and `npm run dev -w @equira/client` in another. A custom preview `PORT` must match across both terminals. Use `npm run test:navigation`, `npm run test:browser`, and `npm run test:browser -- --all-breeds` with the app running. Use `npm test` for Node regressions.

Run `npm run build` for production. Serve `client/dist/` with the existing SPA fallback. Start the API with `npm start` and production values for `NODE_ENV`, `MONGODB_URI`, `CLIENT_ORIGIN` and the relevant host settings. [Startup guide](../README.md)

## 24. Phase 5 Handoff

The homepage still composes Hero, Featured Breeds, Editorial Feature, Horse of the Day, Learning Guides, Horse Fact, Breed Spotlight and Closing Callout. Hero uses the credited responsive `field-close.webp` image with a `field-dusk.webp` fallback, an existing dark wash, a directory CTA, a history CTA and a jump to the Breed Library. The existing field portrait and dusk images appear in the editorial feature and closing callout. The editorial motion hook handles hero entrances, section reveals, reduced motion and desktop parallax. Featured Breeds uses the existing carousel and catalog loading, and Horse of the Day uses the API's daily featured breed.

The next phase has the Moss & Moonlight palette, typography, spacing and shared wrapper tokens, plus Photo, PageIntro, Eyebrow, status components, the sticky masthead, search, drawers and footer. Homepage visual review showed room to refine the narrow hero crop and rhythm between the featured carousel and the later breed spotlight. Those homepage decisions belong to Phase 5. Phase 5 can safely begin once independently authorized. The current default services and a fresh alternate-port job were verified, and the navigation, catalog, security and visual regressions passed.
