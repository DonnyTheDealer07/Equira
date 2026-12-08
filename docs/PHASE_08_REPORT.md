# EQUIRA Phase 8 report

8 December 2026 · Local implementation and verification

## 1. Overall phase status

**Partially complete.** The profile redesign is implemented across 207 catalog routes. The evidence audit covers all 207 entries. The research supplement adds 196 findings across 143 breeds. Authoritative evidence remains unavailable for many fields, and 36 breeds still need a verified photograph.

## 2. Completion methodology

The audit assesses 207 breeds across 29 fields, for 6,003 decisions. It counts only the verified status in the verified-field percentage. Coverage rose from **21.21%** (1,273 cells) to **23.65%** (1,420 cells). The breed-level supplement rate is **69.08%** (143 of 207). Technical profile coverage is **100%** (207 of 207 existing profile routes implemented and rendered in the sweep).

## 3. Previous phase verification

Reviewed the available reports for phases 1, 2, 3, 4, 6 and 7, plus the Phase 7 workspace verification, media audit and local production deployment report. The Phase 2 file is effectively empty. A Phase 5 report was unavailable. The starting revision was ea432baa, matching the deployment report. The workspace used React JSX, plain CSS, GSAP, native Node and Atlas. The public frontend and API health were reachable. [Production deployment report](PRODUCTION_DEPLOYMENT_REPORT.md)

## 4. Initial profile audit

The baseline build and 24 tests passed. The original profile repeated the primary photograph in a second gallery and used a compare link that opened a fresh one-breed URL. Research findings, national records and legacy text were grouped separately from their subjects, and only the loaded JavaScript set breed metadata. Captured 39 baseline screenshots and 45 cold-context measurement samples. [Baseline evidence](../.qa/phase-08/baseline/)

## 5. Research methodology

Reviewed the original catalog, legacy findings, national notes, morphology measurements and media records. Reopened 200 linked FAO DAD-IS records and checked horse species, record name and country. The seven entries without a national link received a registry, studbook or agency review. Work proceeded in 14 batches of up to 15 slugs. A per-record digest and source URL make the national review resumable. Positive national use flags and name variants received separate scope labels. Handwritten findings cite their evidence and access date. [Batch progress](breed-research-progress.json) · [Research guidelines](BREED_RESEARCH_GUIDELINES.md)

## 6. Sources consulted

- FAO and national reporting authorities supplied population, name, morphology and activity data. The Italian biodiversity registry and Spanish agriculture ministry provided local history and conservation context. [FAO breed information](https://www.fao.org/dad-is/data/breed-information/en) · [CREA Ventasso registry](https://rica.crea.gov.it/APP/anb/risorsa-IT08tx00097960163) · [Spanish Retuertas profile](https://www.mapa.gob.es/en/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/caballo-de-las-retuertas)
- National and breed registers supplied classification, selection, registration and breed-standard evidence. [ICAR horse registry](https://nbagr.res.in/horse-pony-donkey/) · [Hannoveraner Verband](https://www.hannoveraner.com/en/pferdezucht/breeding-programs/) · [Oldenburg Verband history](https://oldenburger-pferde.com/en/about-us/history) · [Welsh breed descriptions](https://www.wpcs.uk.com/the-welsh-breed-descriptions)
- Research and conservation agencies supplied scoped findings for regional horses and managed populations. [Mongolian population study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9890337/) · [Indian pony comparison](https://pubmed.ncbi.nlm.nih.gov/22444405/) · [SA Boerperd performance study](https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S0375-15892020000100011) · [BLM March 2026 estimates](https://www.blm.gov/sites/default/files/docs/2026-03/2026-Wild-Horse-and-Burro-Population-Estimates.pdf)

The [supplement](../shared/data/phase-08-research.json) lists the complete claim-to-source associations and dates.

## 7. Number of breeds researched

**207 catalog entries reviewed.** That includes 200 matching national records and seven registry or agency reviews for entries without a DAD-IS link.

## 8. Number of breeds with newly verified information

**143 breeds** received 196 publishable findings, comprising 60 editorial summaries and 136 scoped name or use findings. The remaining 64 have a recorded review with no Phase 8 finding added. The dataset includes an explicit conflicting record for Welsh Section B limits and cites 161 distinct URLs.

## 9. Research completeness before and after

| Field status | Before | After |
| --- | ---: | ---: |
| Verified | 1,273 | 1,420 |
| Partially documented | 1,086 | 1,036 |
| Conflicting | 3 | 4 |
| Unavailable | 3,641 | 3,543 |
| Not applicable | 0 | 0 |

## 10. Field-by-field completeness

The audit lists verified, partial, conflicting, unavailable and not-applicable counts before and after for all 29 fields. Its machine-readable copy includes each breed’s field status and new finding IDs. [Field-by-field audit](BREED_RESEARCH_AUDIT.md) · [Machine-readable completeness](breed-research-completeness.json)

## 11. Unresolved research

The open-field table in the audit is the complete breed-by-breed register. The sparsest fields include lifespan, feeding, exercise, grooming, observed behaviour, health predispositions and typical weight. Dated country estimates and registry measurements remain useful within their own scope. [Open fields by breed](BREED_RESEARCH_AUDIT.md#open-fields-by-breed)

## 12. Conflicting findings

Welsh Section B has different stated height limits in the British and US registries. Both limits are cited individually. Three inherited height findings flag suspect national values for Highland Pony, Kathiawari and Kerry Bog Pony. The audit preserves each conflict and its source scope. [British Welsh standard](https://www.wpcs.uk.com/the-welsh-breed-descriptions) · [US Welsh registry](https://wpcsa.org/start/about-our-breed/)

## 13. Profile redesign

Introduced a photography-led header with breadcrumbs, identity and comparison controls, compact key facts, a sticky section index and editorial chapters. Sections use original text, structured findings and direct links to supporting research. Empty optional sections are omitted. The layout uses the existing Moss & Moonlight tokens, Cormorant Garamond and DM Sans.

## 14. Photograph gallery

One primary figure displays the current image, its source and licence. Thumbnail selection, arrows, swipe, an expanded native dialog, Escape, focus restoration and retry are available. The dialog renders the current photograph on demand. Narrower photographs display in full within the frame. Small renditions remain lazy, and historical illustrations retain their existing grouping and credit.

## 15. Photograph coverage

**171 of 207 (82.61%) before and after.** The catalog retains 214 effective media records, 43 local files, 21 multi-photo breed profiles and 32 secondary gallery photographs. Chromium decoded all 227 tested primary external and bundled image URLs. The Australian Riding Pony lead identified a separately registered type. The photographed horses in Bhutan, Sikkim, Zanskar and the Azores lacked breed-level identification at the original source. The Boerperd photograph used a shared label and could not establish the SA registry. The Retuertas and Bhimthadi agency images identified the breed, with image-specific reuse rights unconfirmed. [Decode log](../.qa/phase-08/media-decode.log) · [Australian Riding Pony](https://commons.wikimedia.org/wiki/File:AusRidingPony.jpg) · [Bhotia lead](https://commons.wikimedia.org/wiki/File:BhutanPackCrossing.jpg) · [Zaniskari lead](https://commons.wikimedia.org/wiki/File:08IN1912_horse_and_Gamburanjun.jpg) · [Azores lead](https://commons.wikimedia.org/wiki/File:Mother_%26_child_(3240491146).jpg) · [Boerperd lead](https://commons.wikimedia.org/wiki/File:Boerperd.JPG) · [All 36 missing profiles](../.qa/phase-08/media-coverage.json)

## 16. Statistics and units

The statistics show origin, height and weight, with lifespan and scoped conservation where available. The intro shows breed type. Characteristics lists the complete measurement records and references. The existing conversion utility supplies centimetres, hands and inches, kilograms and pounds for both profile and comparison. Model references, registration limits, observations and averages retain their evidence labels.

## 17. Section navigation

Only present chapters appear in the index. Direct hashes, keyboard focus, viewport offsets, active location and reduced motion were tested. In compact landscape, the profile index scrolls with content to preserve the reading area.

## 18. Comparison integration

The profile toggles the existing session-scoped comparison selection. The button communicates selection and capacity, and the ordered link opens the existing shareable comparison URL. The suite exercised the three-breed limit and persistence across profiles. The comparison table presents measurements through the same component as the profile.

## 19. Related breeds

Cited links now include foundation ancestry, documented population relationships and regional histories. The cards explain the relationship when evidence is attached. The fallback uses a labelled origin or breed type. Related cards fetch near the reading position.

## 20. Backend and API

The existing detail and lookup endpoints merge the same Phase 8 findings in bundled preview and Atlas modes. Existing rate limits, input validation, media associations and catalog paths remain in service. **PASS** for 14 endpoint probes in each mode and 26 sampled profile parity checks. The overlay uses the existing breed lookup. [API integrity](../.qa/phase-08/integrity.json)

## 21. Data architecture

The supplement holds claims keyed by existing slug and finding ID. Sources, access dates, related slugs and timeline order are validated. The base catalog and photo manifest retain their original hashes. [Data schema](BREED_DATA_SCHEMA.md)

## 22. Database synchronization

The deployment proposal is application-only and specifies zero Atlas writes. Its rollback is the compatible prior application revision. The data-schema guide documents how to produce a future field-level dry-run plan and record backup if persistence is separately authorized. [Database architecture](BREED_DATA_SCHEMA.md#api-and-database)

## 23. Component architecture

Breed composes BreedHeader, BreedGallery, BreedStats, BreedSectionNavigation, BreedProfileContent, BreedResearch and RelatedBreeds. A profile normalization module determines chapter availability. Shared utilities handle research validation, measurements and metadata. [Profile architecture](BREED_PROFILE_ARCHITECTURE.md)

## 24. Files created

- Frontend components and styles include BreedSectionNavigation.jsx, profileSections.js, breed-entry.css and breed-gallery.css.
- Research and API files include phase-08-research.json, breed-seo.js and server/src/services/profile-research.js.
- Research scripts include review-national-breed-sources.mjs, phase-08-editorial-research.mjs, build-profile-research.mjs and audit-profile-research.mjs.
- Verification includes profile-research.test.mjs, the local Phase 8 QA scripts and the baseline, final and contact-sheet captures.
- Documentation includes this report, the audit, guidelines, profile architecture, schema, progress manifest and completeness report.

## 25. Files modified

The edited modules include the Breed and Coats routes, existing profile components, comparison table, shared Photo and Sources views, fragment and SEO hooks, editorial motion, shared profile and responsive styles, Vite and Vercel configuration, Mongo model definitions, catalog service, shared research validation and package exports. Existing browser and measurement tests were extended for the redesigned interactions. The workspace inventory lists 25 modified and 19 new project files. [File inventory](../.qa/phase-08/files.txt)

## 26. Files deleted

None. Superseded profile styles were removed from the existing shared style sheet after checking their references.

## 27. Dependencies

The implementation uses the existing dependency tree. The package lock stayed byte-for-byte identical. Axe ran from an existing local test tool installation.

## 28. Animation

Added short heading and statistic entrances, a photograph transition and restrained GSAP section and related-card reveals. Effect cleanup follows the route lifetime. Reduced-motion emulation skips the motion treatment.

## 29. Responsive verification

**PASS.** Checked five representative profiles at 320, 360, 390, 430, 540, 768, 820, 1024, 1280, 1440, 1920 and 2560 px and two landscape sizes. Checked long names, several origins, sparse entries and dense sources. [Responsive evidence](../.qa/phase-08/final-metrics.json)

## 30. Accessibility verification

**PASS** for the four automated axe scans, browser keyboard assertions, expanded-view focus containment, Escape and focus restoration, reduced motion, emulated touch and forced-colors review. **NOT TESTED** for dedicated screen-reader speech, OS-level high contrast and physical devices. Automated checks cover the recorded states. [Accessibility evidence](../.qa/phase-08/final-metrics.json)

## 31. Performance before and after

**PASS** against the local targets. Runs used Chromium, Vite previews of production builds, the same local Atlas API, fresh browser contexts, reduced motion and unthrottled CPU and network. Captures covered 13 profiles at three viewport sizes. Arabian, Cob Normand and Andravida each had three desktop trials. Resource-byte rows below use the median of those desktop trials through initial profile readiness.

| Metric | Baseline | Final |
| --- | ---: | ---: |
| Median LCP, all 45 samples | 456 ms | 460 ms |
| Worst LCP, all 45 samples | 1,944 ms | 1,888 ms |
| Worst CLS, all 45 samples | 0.00010 | 0.01098 |
| Breed route JavaScript, gzip | 3.13 kB | 7.30 kB |
| Global CSS plus profile CSS, gzip | 9.05 kB | 11.44 kB |
| Initial JavaScript, representative desktop transfer | 131,654 B | 154,539 B |
| Initial CSS, representative desktop transfer | 9,063 B | 11,470 B |
| Arabian image transfer | 232,838 B | 232,838 B |
| Cob Normand image transfer | 201,757 B | 201,759 B |
| Andravida image transfer | 0 B | 0 B |
| Arabian detail API body | 6,605 B | 7,201 B |
| Cob Normand detail API body | 8,499 B | 8,499 B |
| Andravida detail API body | 2,991 B | 3,468 B |

The route still loads separately. The gallery maintains fixed framing as photos load, stops repeating the primary photograph as a second gallery figure and defers expanded viewing and related-card requests until needed. Delivery from a live Phase 8 deployment and production field metrics remain **NOT TESTED**. [Baseline](../.qa/phase-08/baseline-metrics.json) · [Final](../.qa/phase-08/final-metrics.json) · [Build report](../.qa/phase-08/build-final.log)

## 32. SEO

**PASS** for 207 generated metadata entries, 171 licensed social image references and the 217-URL sitemap. Profile titles, descriptions, canonical and Open Graph data and Article JSON-LD are emitted in the initial HTML and updated on navigation. The production build uses the known public site origin. [Build verification](../.qa/phase-08/integrity.json) · [Public domain](https://equira-eta.vercel.app)

## 33. Visual evidence

Baseline and final desktop, tablet and mobile captures cover Arabian, Friesian, Thoroughbred, Shire, Akhal-Teke, Icelandic Horse, Shetland Pony, Andalusian, SA Boerperd, Andravida, Chummarti, Italian Heavy Draught and Cob Normand. Captured 39 baseline and 45 final screenshots. Extra captures show gallery controls, the expanded view, comparison, source navigation and forced colours. Opened the screenshots and contact sheets, then corrected framing in narrower photographs and recaptured the source panel after fragment navigation settled. [Baseline](../.qa/phase-08/baseline/) · [Final](../.qa/phase-08/final/) · [Before and after](../.qa/phase-08/before-after.png) · [Desktop](../.qa/phase-08/desktop-review.png) · [Mobile](../.qa/phase-08/mobile-review.png) · [Gallery](../.qa/phase-08/gallery-review.png)

## 34. Automated test results

| Verification | Result |
| --- | --- |
| npm ci, npm run check, npm run lint, npm audit | PASS |
| npm test, 29 automated checks | PASS |
| npm run build, including the hosted-mode configuration | PASS |
| npm run dev and npm run start:preview | PASS |
| npm run test:navigation | PASS |
| npm run test:browser | PASS |
| npm run test:browser -- --all-breeds | PASS |
| Axe, responsive screenshots and touch emulation | PASS |
| Local and primary external image decode | PASS |
| Atlas integrity, API mode parity and production metadata artifacts | PASS |
| Dedicated screen reader and physical device | NOT TESTED |
| Live release of Phase 8 and field Core Web Vitals | NOT TESTED |

## 35. All-breeds browser sweep

**PASS.** All 207 profile routes and 207 directory cards rendered. The sweep includes a missing-or-present photograph test and both measurement states on every profile. The browser suite also checks search, filters, comparison, refresh, deep links, API outage recovery and application console output. [Full sweep log](../.qa/phase-08/test-all-breeds.log)

## 36. Security verification

**PASS.** The existing API tests exercised rate-limit responses, CORS, input validation, security headers and safe startup errors. Dependency audit reported zero vulnerabilities. External reference and media links use HTTPS and exclude credential-bearing links. Scanned 21 public JS and CSS build files for configured private values. [Build verification](../.qa/phase-08/integrity.json)

## 37. Data preservation

**PASS.** All 52 original data and image file hashes matched, along with the ordered slug fingerprint. Atlas read-only verification checked all six model collections, 207 stored breed slugs, unique indexes and the 202 stored media records. The existing overlay yields 214 effective media records. [Preservation evidence](../.qa/phase-08/preservation.json) · [Read-only Atlas checks](../.qa/phase-08/integrity.json)

## 38. Remaining limitations

There are 3,543 unavailable and 1,036 partially documented field states, plus four conflicts. Thirty-six breed profiles still need a licensed, reliably identified photograph. The gap register records specific evidence needs. Local browser results do not provide production field performance. [Unresolved research](BREED_RESEARCH_AUDIT.md#open-fields-by-breed)

## 39. Decisions made

Chose the current catalog as the stable identity register, used a versioned read-time overlay for Phase 8 findings, retained national context at the point of use, and used local production-build previews for visual comparisons. Section navigation is horizontal and scrollable on compact widths. Related cards defer fetching until the reader approaches them. The report uses strict verified-field counts rather than a visitor-facing completeness score.

## 40. GitHub and deployment

The Phase 8 changes are local. Remote main still points to ea432baa913fbc24a128ab5f03269ad9077f890d. The public root and direct Arabian URL returned HTTP 200, and public API health returned HTTP 200 with MongoDB mode. Release review should include a hosted preview of the new static breed metadata and Vercel fallback routing. [Public status](../.qa/phase-08/production-status.json) · [Production deployment report](PRODUCTION_DEPLOYMENT_REPORT.md)

## 41. Startup

From the repository, use npm ci and npm run dev for the normal configured frontend and API. Use npm run start:preview to run the bundled API. Use npm run build for production artifacts, with VITE_SITE_URL set to the intended public origin for canonical URLs and the sitemap.

## 42. Phase 9 handoff

The batch progress manifest, open-field register and withheld media evidence carry forward the outstanding work. A later phase can extend specific evidence gaps and evaluate the hosted release after approval. Phase 8 work ends here.
