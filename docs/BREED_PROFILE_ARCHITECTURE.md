# Breed profile architecture

The lazy Breed route requests the existing slug endpoint and provides loading, recovery and missing-page states. BreedEntry composes the header, verified photograph gallery, statistics, section navigation, chapters, historical illustrations and related breeds. The shared design tokens drive profile spacing, colours and typography.

| Area | Responsibility |
| --- | --- |
| BreedHeader and BreedGallery | Catalog identity, comparison toggle, primary photograph, thumbnail selection, directional controls, swipe and expanded dialog. |
| BreedStats and BreedMeasurements | Shared conversion and evidence labels. Characteristics holds the detailed measurement records and citations. |
| profileSections and BreedProfileContent | Build chapters from available evidence and map structured findings into topics. |
| BreedResearch | National figures with country and year, historical timelines, conflicting evidence and source index. |
| BreedSectionNavigation | Fragment URLs, heading focus, reduced-motion-aware scrolling and sticky reading position. |
| RelatedBreeds | Cited relationships first, then catalog links or a labelled origin or type grouping. Fetch when the reader approaches the section. |

Photo selects approved responsive renditions and advances through alternatives after an error. The profile gallery offers a retry when those alternatives are exhausted. The expanded view uses the same selection. SiteDialog provides modal focus containment, Escape dismissal and scroll restoration. Original credits remain visible on the page and in the expanded view. Small thumbnails use approved renditions where supplied. Historical illustrations remain in their own section.

Profile and comparison use the shared measurement records and formatter. Hands appear in hands-and-inches notation, while centimetres, kilograms and pounds follow the shared conversion and rounding paths. The profile reuses the existing session comparison selection and three-breed limit. The comparison page continues to consume the ordered, shareable query string.

GSAP and ScrollTrigger animate selected headings, statistics, chapters and related cards. Motion cleans up on route changes and honours the user preference. The lazy profile route loads its own style sheets.

The Vite build emits per-slug HTML metadata linked to the same SPA entry. The route updates that metadata on client-side navigation. Deployment supplies the public site origin for canonical URLs, social image URLs and the sitemap. The build and runtime share the metadata function. Vercel’s filesystem precedence serves existing breed pages, with the SPA fallback for other routes. [Vercel routing configuration](https://vercel.com/docs/project-configuration/vercel-json)
