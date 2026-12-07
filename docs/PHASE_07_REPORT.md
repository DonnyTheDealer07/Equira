# EQUIRA Phase 07 Report

Premium Breed Encyclopedia and Discovery Experience · 7 December 2026

## 1. Phase Status

**COMPLETE · 100% of the applicable Phase 7 implementation and verification scope.** The Breed Library now offers a compact editorial introduction, repeatable origin, type and coat filters, height ranges, grid and list layouts, and a three-breed comparison tray. All 207 directory cards and profiles remain accessible.

- **PASS** · Search and filters, result accuracy, sorting, layout switching, comparison persistence, pagination, accessible mobile filtering, URL restoration, and API parity.
- **PASS** · 23 automated tests, the full browser catalog sweep, eight axe scans, 13 responsive viewports, Brave, Playwright Firefox and Playwright WebKit.
- **PASS** · Homepage mobile CLS fell from 0.132 to 0.041. All live image references and the original database, license and source evidence were preserved.
- **FAIL** · None in final applicable checks. Earlier issues with filter labels, comparison labels and rapid input after returning from profiles were corrected and retested.
- **NOT TESTED** · Dedicated assistive-technology speech, native Safari, physical mobile devices and field Core Web Vitals. Phase 5 artifacts and the original Phase 2 narrative were unavailable.

## 2. Previous Phase Verification

Phase 1, 3, 4 and 6 reports and the existing architecture, design and media guides were reviewed. Phase 6’s baseline was independently verified through native development, bundled preview, local production mode, 18 tests, the existing 14 endpoints, six MongoDB indexes and the 207-record Atlas fingerprint. The audit confirmed 214 effective media records, 43 bundled assets, 392 image references, 217 sitemap destinations and 171 photographed breeds.

The Phase 2 report contains one newline. Its authentic Atlas baseline, source fingerprints and comparison screenshots remain in the historical QA directory. The local search found no Phase 5 report, homepage guide or Phase 5 QA exports. The existing listeners used native JavaScript watch and Vite. Phase 7 used alternate ports for independent verification. [Current workspace verification](WORKSPACE_VERIFICATION_PHASE_07.md)

## 3. Outstanding Phase 6 Issues

The homepage’s late text reflow moved the vertically centred hero content. Reserving a minimum mobile text block preserved the existing fonts, composition and image while reducing median CLS from **0.132 to 0.041** at 390×844. The desktop homepage design remained outside the work.

The source-link audit still saw five HTTP 403 responses and one HTTP 429. The calls affected the three historical Pexels URLs, the original Biodiversity Heritage Library page, the FEI record and the Jezdci.cz article. The app credits have independent evidence for the directly used images. The public Commons copy of the Hebridean plate, federation notice for Nereo, Jezdci article for Kontana and Pexels license were checked. No fresh missing-breed lead had sufficient identity and reuse evidence to justify a new acquisition. All 36 photograph gaps and the previous research register remain intact. [Homepage comparison](../.qa/phase-07/before-after.png) · [Source-link recheck](../.qa/phase-07/source-links/IMAGE-AUDIT.md) · [Image coverage](IMAGE_COVERAGE.md)

## 4. Initial Directory Audit

The previous route used a large PageIntro, a full-width search field, five inline selectors and a standard card grid. Mobile stacked the filters above the results. At 390×844, the first photographed breed sat below the first viewport. The page component interpreted URL parameters in place. The backend matched literal regular-expression phrases against names and aliases; single origin, type, coat and exact height values were supported. Name A–Z and Z–A sorting and 12-item pagination already worked. Cards included descriptions and credits, with comparison available via a profile or the separate comparison screen. Full breed objects were returned for directory cards and global search suggestions. [Baseline screenshots](../.qa/phase-07/baseline-review.png)

## 5. Directory Redesign

The index now pairs a concise serif introduction with the live catalog total, a prominent name search and useful catalog shortcuts. Desktop places a filter rail next to a three-column photo-led index. Tablets and mobiles use a compact toolbar and on-demand filters. The narrow mobile layout fits search, type shortcuts, filter, sort and view controls above the first card. The dark header, paper surfaces, gold accents, editorial typography and spacing follow Moss & Moonlight. [Final directory](../.qa/phase-07/final-review.png)

## 6. Search Improvements

Names, recorded aliases and exact catalog origin labels are searchable. The service normalizes Unicode, combining accents, whitespace, case and common dash forms before literal matching. It orders exact names ahead of exact aliases, then name and alias prefixes and substrings, followed by origin matches. The name and slug break ties deterministically. No edit-distance matching or fabricated aliases were added. Search accepts accented and partially typed names, including Marismeña and Nooitgedacht Pony. The directory submits on Enter or Search. Global suggestions use the same service and a 180 ms debounce. Cancellation and commit guards prevent obsolete results from replacing newer queries. [Search contract](BREED_SEARCH_AND_FILTERS.md)

## 7. Filtering System

Origin, breed type, coat colour and height are enabled. The first three accept up to eight distinct choices each and apply OR within a group and AND across groups and search. Multi-origin values use the recorded compound label and its exact slash-separated labels. Height retains exact hands and inches and adds an inclusive range. A breed matches when an eligible observation or interval overlaps after inch rounding. Unrecorded height and coat data are excluded only when their filter requires known values. Facet counts include search and the other groups, excluding the group that owns the selected option. Regional, conservation and weight filters await sufficiently consistent sourced metadata. No rarity shortcuts were created.

## 8. Desktop and Mobile Filter Experience

Desktop groups collapse through native details without losing the committed selection. Options show live counts. Active chips show readable labels and can remove one value or clear the filters. Chip removal moves focus to a neighboring chip or the results heading. Below 1,024 CSS pixels, one native dialog presents the same controls. Changes commit immediately and remain applied on close. Escape, the close button and Show results return focus to the trigger, including short landscape views. Navigating back out while the dialog is open restores normal scrolling. [Mobile evidence](../.qa/phase-07/mobile-review.png)

## 9. Sorting and Results Toolbar

The toolbar offers A–Z, Z–A, relevance with a search, origin alphabetically, shortest height first and tallest height first. Height sorts use the shortest eligible recorded endpoint or point and put unrecorded values last in both directions. The total catalog count is separate from the current filtered count and visible result range. Grid and list controls have pressed states and preserve the current page and all filters.

## 10. Breed Card Redesign

Each directory card presents the verified primary photograph, name, origin, breed type and a compact reported height when an eligible range, typical value or average exists. The existing Photo component preserves aspect ratio, appropriate crop or contain, lazy loading, finite recovery and the photograph-unavailable fallback. A profile link surrounds only the card's navigation content. Independent comparison and photo-credit controls remain usable with keyboard and touch. No generic photography was substituted.

## 11. Grid and List Views

The grid uses three columns from 1,024 CSS pixels, two from 550 to 1,023 CSS pixels and one below 550 CSS pixels. List rows share the card component and use approximately 176-pixel image slots on larger devices and 108-pixel slots at narrow widths. Publisher-supplied renditions define the lower transfer bound for remote thumbnails. Grid and list reuse the same response. The URL stores the list choice and switching layout neither resets filters nor requests more catalog data.

## 12. Comparison Integration

The directory stores up to three distinct slugs and display names in the current tab's session storage. Toggling an existing selection removes it. The tray communicates selection and limit, supports removal and clearing, and links to the existing comparison route once at least two breeds are selected. The same selection persists through pagination, search, view changes, filters and return from a profile. The comparison route still uses the existing shareable `breeds` query parameter.

## 13. Pagination and URL State

The directory keeps 12 results per page and exposes previous, next, numbered endpoints and a current-page indication, with ellipses between distant pages. Changing search, filters or sort resets the page. Grid and list toggles keep it. URLs support `q`, repeatable `origin`, `type`, `coat`, `height`, `minHeight`, `maxHeight`, `sort`, `page` and `view`. The parser normalizes quantities, duplicate facets and defaults, drops unsupported keys and bounds pages. Unsupported facet labels can produce an empty match with a way to clear them. Explicit page clicks focus the results heading and move it into view. Browser history, refresh and the profile breadcrumb restore directory state.

## 14. Loading, Empty and Error States

The initial view reserves card dimensions with static skeletons. Existing cards remain visible during background refresh and the results region announces the update. Empty results include search and filter recovery while retaining the committed query. Network failures display an error with Try again. The retry uses the same URL. Injected 503 responses and recovery were exercised at desktop and mobile widths.

## 15. Backend and API Improvements

The existing breeds endpoint accepts repeatable facets, additional sort values and decimal-hands ranges. `fields=card` returns compact cards and contextual facets. `fields=suggestion` returns name, slug and origin. Existing full-record requests, endpoint names, wrappers, validation middleware and database collections remain supported. Atlas uses a read-only catalog projection. Measurement fields are read for all candidates only when needed for height filtering or sorting. A second lookup uses the existing slug index for page records or primary photos. Both modes share matching, sorting and pagination. Twenty-nine complete case responses agreed across modes, including both pages of a 207-card export. An Atlas index addition is unnecessary at this catalog size. Re-evaluate search indexing only if indexed, read-only measurements show a future need. [Mode parity](../.qa/phase-07/api-parity.json)

## 16. Animation Improvements

The existing GSAP helper adds a short editorial entrance and a bounded reveal for the first four ready cards. The directory skips ScrollTrigger entirely. The directory's initial reduced-motion state also skips the intro import. Component effects revert contexts on updates and unmount. Filter and tray transitions use short transform and opacity animations with the shared reduced-motion stylesheet. Loading placeholders stay static.

## 17. Final Code Architecture

`pages/Breeds.jsx` composes the directory. `components/breeds/` contains the shared card, search, discovery, filter dialog and rail, toolbar, results, tray and pagination. `hooks/useBreedDirectory.js` connects the URL to the abortable catalog request. `hooks/useBreedComparison.js` owns the short-lived selection. `utils/breedQuery.js` handles browser query values and the shared directory module defines filter groups and sort keys. The server’s catalog controller validates query shape and the discovery service performs matching and contextual facets. Directory-only CSS loads with the route. Shared controls stay in the common UI stylesheet. [Directory architecture](BREED_DIRECTORY.md)

## 18. Files Created

| Path | Purpose |
| --- | --- |
| `client/src/components/breeds/BreedDiscovery.jsx` | Verified type shortcuts |
| `client/src/components/breeds/BreedComparisonTray.jsx` | Comparison tray and announcements |
| `client/src/components/breeds/BreedResultsToolbar.jsx` | Count, sort, layout and active filter actions |
| `client/src/hooks/useBreedDirectory.js` | Committed directory state and data |
| `client/src/hooks/useBreedComparison.js` | Tab-scoped comparison preferences |
| `client/src/utils/breedQuery.js` | URL parsing and serialization |
| `client/src/styles/components/directory-cards.css` | Grid and list cards and skeletons |
| `shared/directory.js` | Shared directory fields and normalization |
| `server/src/services/catalog-discovery.js` | Matching, relevance, sorting, facets and compact records |
| `scripts/breed-query.test.mjs` | Route query regressions |
| `docs/BREED_DIRECTORY.md` | Directory implementation guide |
| `docs/BREED_SEARCH_AND_FILTERS.md` | Search, filters and public contract |
| `docs/WORKSPACE_VERIFICATION_PHASE_07.md` | Current evidence for historical gaps and read-only checks |
| `docs/PHASE_07_REPORT.md` | Final report |

The QA inventory lists each added script, measurement, screenshot and contact sheet. These files are stored in the local ignored QA directory. [File inventory](../.qa/phase-07/files.txt)

## 19. Files Modified

| Path | Change |
| --- | --- |
| `client/src/pages/Breeds.jsx` | Editorial composition, view layout and dialog integration |
| `client/src/components/breeds/BreedCard.jsx` | Shared card with directory layout, comparison and credit placement |
| `client/src/components/breeds/BreedFilters.jsx` | Native desktop filters and mobile dialog |
| `client/src/components/breeds/BreedSearch.jsx` | Submitted search and clear action |
| `client/src/components/breeds/BreedResults.jsx` | Results, retained cards and skeletons |
| `client/src/components/breeds/BreedPagination.jsx` | Range, direct page controls and keyboard state |
| `client/src/components/breeds/BreedHeader.jsx` | Return to prior directory state |
| `client/src/components/layout/GlobalSearch.jsx` | Shared query normalization |
| `client/src/hooks/useCatalog.js` | Compact, suggestion and retained-data reads |
| `client/src/services/catalogApi.js` | Repeated query parameter serialization |
| `client/src/animations/useEditorialMotion.js` | Intro-only GSAP mode and reduced-motion guard |
| `client/src/styles/pages/breed-directory.css` | Directory composition, filter rail, drawer, toolbar and tray |
| `client/src/styles/pages/compare.css` | Comparison picker styles colocated with comparison |
| `client/src/styles/components/ui.css` | Shared select and field styling |
| `client/src/styles/global.css` | Visually hidden accessible text |
| `client/src/styles/main.css` | Route-local directory styles |
| `client/src/styles/responsive.css` | Remove obsolete filter columns and reserve mobile hero copy space |
| `shared/package.json` | Export the shared directory helper |
| `shared/measurements.js` | Reuse eligible height intervals across search and sorting |
| `server/src/controllers/catalog.js` | Validate repeatable facets, projections, ranges and sort |
| `server/src/services/catalog.js` | Read-only compact discovery pipeline |
| `scripts/api.test.mjs` | New catalog and input regressions |
| `scripts/browser-check.mjs` | Exact submit-button locator where a clear button now exists |
| `README.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md` | Directory links and notes |

## 20. Files Deleted

None. The replaced filter-row styles and old inline parser were removed in place. The historical document, media and QA fingerprints passed.

## 21. Dependency Changes

No dependency was added, removed or upgraded. The lockfile matches the baseline. The project kept React, Vite, GSAP, Lucide and Playwright Core at their installed versions. `npm audit` returned zero vulnerabilities.

## 22. Performance Results

Measurements compare uncached local Brave dev views and actual image response bodies with the configured Atlas service. There were three trials each for desktop and mobile, two observable homepage LCP samples per state, and one tablet trial per state. Briefly loaded development CSS modules are counted separately from JavaScript. Values are medians except for the single tablet trial. Byte counts are in decimal bytes.

| Viewport and route | LCP (ms) | CLS | Image requests | Image bytes | Directory API bytes | Development JS bytes | Development CSS bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile home | 376 → 392 | 0.132 → 0.041 | 1 → 1 | 38,806 → 38,806 | — | 12,340,538 → 12,353,590 | 60,541 → 59,708 |
| Mobile directory | 576 → 740 | 0.017 → 0.020 | 2 → 3 | 432,972 → 520,088 | 64,411 → 11,120 | 12,025,856 → 12,114,622 | 60,541 → 76,823 |
| Desktop directory | 568 → 744 | 0.010 → 0.010 | 8 → 6 | 1,035,674 → 1,043,012 | 64,411 → 11,120 | 12,025,856 → 12,114,622 | 60,541 → 76,823 |
| Tablet directory | 684 → 736 | 0.012 → 0.013 | 6 → 9 | 820,225 → 1,260,499 | 64,411 → 11,120 | 12,025,856 → 12,114,622 | 60,541 → 76,823 |

The denser mobile and tablet initial layouts request more visible or near-viewport photos. The desktop requested fewer images with a comparable transfer size. The initial directory API result and facet calls together fell from about 64 KB to 11 KB. One card page still contains at most 12 primary images. Directory-specific CSS moved to its own route chunk. The production main CSS was 47.24 → 46.49 kB, with a 14.33 kB directory stylesheet. The directory JavaScript chunk was 5.53 → 17.72 kB and the production main JavaScript chunk was 315.27 → 317.93 kB, before gzip.

| Interaction | Time to updated UI (ms) | API response bytes |
| --- | ---: | ---: |
| Submit Arabian | 82 → 163 | 6,657 → 2,881 |
| Clear query | 130 → 132 | 63,594 → 11,120 |
| Select Spain | 96 → 103 | 67,080 → 14,045 |
| Next page of Spanish breeds | 87 → 145 | 29,854 → 9,233 |

Action trials compare the baseline and final built frontend against a local production-mode Atlas API. Search and pagination took longer in this small lab sample, while their response bodies shrank. All measured directory LCP samples met the 2.5-second goal and median CLS stayed below 0.10. Source speeds and near-viewport image selection vary. These results are local measurements. [Baseline metrics](../.qa/phase-07/baseline-metrics.json) · [Final metrics](../.qa/phase-07/final-metrics.json) · [Baseline actions](../.qa/phase-07/baseline-actions.json) · [Final actions](../.qa/phase-07/final-actions.json)

## 23. Accessibility Results

Eight final axe scans reported zero findings across desktop grid, list, empty results, active comparison and filters, mobile grid, visible drawer, mobile list and error recovery. Keyboard testing covered Enter search, sort and filter changes, pagination, credit disclosure, comparison, Escape and modal focus restoration. The measured controls met the 44-pixel target on the sampled views. Seven foreground/background pairs measured at least 5.07:1. Forced-colors and reduced-motion visuals were captured. Dedicated Narrator or other screen-reader speech was not evaluated. A Windows Narrator executable was present without an active QA screen-reader session. [Contrast measurements](../.qa/phase-07/contrast.json) · [Keyboard and responsive results](../.qa/phase-07/directory-chromium.json)

## 24. Responsive and Cross-Browser Results

Brave covered 320×720, 360×800, 390×844, 430×932, 540×960, 768×1024, 820×1180, 1024×768, 1280×800, 1440×960, 1920×1080, 2560×1440 and 844×390. Grid and list checks passed at every width. The short drawer had reachable controls. A 200% CSS zoom exercise passed in Brave. Firefox and WebKit passed the functional suite at desktop and mobile widths. The clear action and comparison labels were refined during QA, and the WebKit query timing issue after profile navigation was resolved. These are headless browser engines and emulated sizes. Physical device and native Safari verification remain open.

## 25. Visual Evidence

Baseline and final screenshots cover desktop, tablet and mobile directory entry, plus the mobile homepage. Interactions include list layouts, filters, chips, search, pagination, comparison, skeleton, empty, error, recovery, the labelled fallback, a long breed name, photo-credit focus, forced colors and reduced motion. The before-and-after and mobile contact sheets were opened and inspected. During visual review the search hint was shortened and the list credit action gained room. [Baseline](../.qa/phase-07/baseline-review.png) · [Final](../.qa/phase-07/final-review.png) · [Before and after](../.qa/phase-07/before-after.png) · [Mobile review](../.qa/phase-07/mobile-review.png) · [Interaction review](../.qa/phase-07/interactions-review.png)

## 26. Testing Results

| Check | Result |
| --- | --- |
| `npm run check`, `npm run lint`, `npm test` | PASS · Baseline 18, final 23 |
| `npm run build` and built frontend preview | PASS |
| `npm audit` | PASS · Zero vulnerabilities |
| `npm run dev`, `npm run start:preview`, local production `npm start` | PASS · Both backend modes |
| `node .qa/phase-06/api.mjs` | PASS · 14 endpoints across each local configuration and all six model keys |
| `node .qa/phase-07/api-parity.mjs` | PASS · 29 equivalent discovery cases and all 207 compact cards |
| `npm run test:navigation` | PASS · Navigation, global search, keyboard and recovery |
| `npm run test:browser`, `npm run test:browser -- --all-breeds` | PASS · All page types, 207 profiles and 207 cards |
| `node .qa/phase-07/directory.mjs chromium`, `firefox` and `webkit` | PASS · Desktop and mobile, zero unexpected console messages |
| `node .qa/phase-07/directory.mjs chromium` against bundled preview | PASS · Directory and comparison flows |
| `node .qa/phase-07/contrast.mjs` | PASS · Seven computed contrast pairs and a visible 44-pixel focus target |
| `node .qa/phase-07/performance.mjs baseline` and `final` | PASS · Ten route samples per state |
| `node .qa/phase-07/actions.mjs baseline` and `final` | PASS · Twelve interaction measurements per state |
| `npm run media:audit -- --images-only --output-dir .qa/phase-07/media` | PASS · 392 available images and three historical supporting-page warnings |
| `npm run media:decode -- --local --output-dir .qa/phase-07/media` | PASS · 392 same-day decode results reused. Browser visual checks made real image requests. |
| `npm run media:coverage -- --audit .qa/phase-07/media/image-audit.json` | PASS · 171 photographed breeds |
| Full link audit, `node .qa/phase-07/preserve.mjs final`, and `node .qa/phase-07/contact.mjs` | PASS · Six external link warnings, preserved baseline and visual evidence |
| Dedicated speech, native Safari, physical devices and field performance | NOT TESTED |

The five new automated tests cover verified names and aliases, Unicode and literal punctuation, contextual OR/AND facets and projected cards, height overlap and missing values, and two URL normalization and serialization scenarios. The directory QA injected outages and delayed superseded search and filter responses. Running the full app sweep and heavy API checks used separate local API listeners or sequential commands to preserve the normal rate limits. [Machine-readable test results](../.qa/phase-07/test-results.json)

## 27. Security and Data Preservation

All 207 non-media breed fingerprints and 654 protected historical files matched. The 207 stored Atlas breed records matched the existing SHA-256 fingerprint and raw Atlas retains 202 media records. Both modes still return 214 effective media records, 43 bundled image assets, and 171 verified photographed breeds. No Atlas writes or index changes occurred. The private environment matched its fingerprint. Production configuration validation, Helmet, CORS and rate limiting passed. The build checks confirmed the two-value Vite public allowlist, absence of sampled private values in artifacts and 217 sitemap destinations. The historical account-owner credential instructions remain available. [Preservation](../.qa/phase-07/preservation.json) · [Media audit](../.qa/phase-07/media/IMAGE-AUDIT.md)

## 28. Final Directory Statistics

| Measure | Final |
| --- | ---: |
| Breeds and unique slugs | 207 |
| Verified photographed breeds | 171 |
| Profiles with a labelled photo fallback | 36 |
| Photograph coverage | 82.61% |
| Active filter groups | 4 |
| Sort options | 6 |
| Layouts | 2 |
| Cards per page / default pages | 12 / 18 |
| Comparison limit | 3 |
| Automated tests | 23 |
| Public API endpoints / Mongoose models | 14 / 6 |
| Vulnerabilities reported by npm | 0 |

## 29. Remaining Issues and Blockers

Thirty-six breeds still lack a verified photograph. Six rights or source citations show access-denied or throttled responses in the automated check, with independent evidence retained where available. National risk classifications differ and coat and measurement data are incomplete. The narrower initial layout makes relevant photos visible sooner, which raises image bytes in the mobile and tablet samples. The original Phase 5 and Phase 2 narrative evidence remains unavailable. No database or deployment action is required. Phase 7 chose per-tab comparison storage, URL-based layout state, self-excluding facets, English name collation, and the lowest eligible recorded height for numeric ordering. Native assistive technology and device verification remain separate manual work.

## 30. Startup and Verification Commands

```powershell
npm ci
npm run dev
npm run start:preview
npm run dev -w @equira/client
npm run build
# Production mode uses the configured server environment
$env:NODE_ENV='production'
npm start
npm test
npm run test:navigation
npm run test:browser
npm run test:browser -- --all-breeds
node .qa/phase-07/directory.mjs chromium
node .qa/phase-07/directory.mjs firefox
node .qa/phase-07/directory.mjs webkit
npm run media:audit -- --images-only --output-dir .qa/phase-07/media
npm run media:decode -- --local --output-dir .qa/phase-07/media
npm run media:coverage -- --audit .qa/phase-07/media/image-audit.json
```

Development and preview API startup are alternatives. To pair the preview API with Vite, run the Vite command in another terminal and match their `PORT` values. Set `EQUIRA_TEST_URL` to the appropriate running frontend for QA. The Phase 7 harness otherwise defaults to `http://localhost:5186`. Set `EQUIRA_AXE_PATH` to a locally available axe build to run the optional accessibility scan. The parity harness expects bundled preview on 3106 and local production Atlas on 3004.

## 31. Phase 8 Handoff

The breed route remains `pages/Breed.jsx`, composed from BreedHeader, BreedStats, BreedProfileContent, BreedGallery and RelatedBreeds. Measurement and research components already differentiate documented ranges, individual observations, standards, unknowns and sources. The gallery uses static figures with attribution, and the labelled historical illustration remains in its own section. The Phase 7 breadcrumb returns to the originating directory search and filter state.

All 207 entries have a description, origin, type and at least one source. Counts of empty bundled fields are 183 physical descriptions, 202 temperament entries, 110 coat lists, 42 use lists, 65 eligible height records, 94 eligible weight records, seven national records and 35 national risk records. Individualized research notes are absent for 105 profiles and 191 use the type-based related-breed fallback. These gaps describe the current catalog fields and do not rule out qualifying evidence in the existing sources.

The profile body can be long on mobile and many rare breeds have a sparse first screen. Phase 8 can introduce compact on-page navigation, a more scannable evidence-first layout, and focused galleries with only genuinely distinct images. Prioritize specialist and registry evidence for the empty fields, preserve observation scope and existing citations, and improve related breeds using documented connections where available. The 36 missing photographs and archive exceptions should retain their labelled treatment. Phase 8 can begin safely after the user initiates it.
