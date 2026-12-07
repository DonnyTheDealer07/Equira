# EQUIRA Breed Library

The Breed Library opens with the live catalog total, a submitted-search form and breed-type discovery shortcuts. A sidebar appears at widths of 1,024 CSS pixels and up. Smaller layouts use one native filter dialog with immediate changes, a visible Show results button and Escape-to-close behavior. Closing returns focus to the Filters button. The dialog locks background scrolling while open, uses one set of controls, and fits short landscapes and safe areas.

The toolbar shows the current match count and visible range, sort, view and active chips. Native controls and link focus remain available on touch and keyboard. The grid has three columns on desktop, two at intermediate widths and one at narrow widths. The compact list presents the same records with smaller image slots. View is a shareable URL preference with no extra API request.

Directory cards use the established shared Photo component and Atlas image precedence. Each renders at most one verified primary image, with a labelled fallback when unavailable. Cards show the catalog name, origin and type. A height appears only when the breed has an eligible documented range, typical value or average. Photo source and license credits remain available under a disclosure independent of the profile link and comparison button. Grid and list CSS load with the directory route.

Comparison keeps up to three distinct names and slugs in session storage for the current tab. Search, sorting, pagination, filters, links into profiles and view changes preserve the selection. The tray can remove a single breed or clear the selection. Its shareable link opens the existing comparison page with two or three breeds. Selecting one shows the requirement for a second.

The initial load uses unanimated placeholders with the grid or list dimensions. During a new request, previously rendered cards remain visible while the results region reports an update. An empty response offers a reset and, where useful, a way to retain the query while clearing its filters. The error state retries the committed request. Pagination draws the current page, endpoints and nearby pages, and scrolls to the results heading on intentional page changes. A profile link includes the directory location for the breadcrumb return.

`Breeds.jsx` composes the route. `useBreedDirectory.js` owns URL updates and directory data, `breedQuery.js` parses and serializes shareable options, `useBreedComparison.js` owns tab selection, and the existing `useCatalog.js` hook handles cancellation and responses. The editorial motion hook runs once for the directory introduction. GSAP gives the first four cards a short reveal when a new result set arrives. Reduced motion bypasses the reveal, and the directory does not instantiate ScrollTrigger effects.

[Search, filter and API details](BREED_SEARCH_AND_FILTERS.md) · [Phase 7 verification](PHASE_07_REPORT.md)
