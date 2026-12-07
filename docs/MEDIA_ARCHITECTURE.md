# Media architecture

Bundled catalog images live in `shared/data/media.json`, `shared/data/photo-additions.json` and `shared/data/verified-media.json`. The first two files and the 43 files in `client/public/images/` retain their established IDs, files and credit records. The Phase 6 manifest wraps a standard photo record with the original source, dimensions, verification date, type and identity evidence. Entries have stable manifest keys. Existing and supplemental records share the same original-asset SHA-1 or source URL deduplication rules.

- `photo` contains the catalog breed slug, title, alt text, credit, original source page, license, modification notice, verified direct HTTPS URL and measured dimensions. Optional variants pair a supplied URL and a real candidate width. Optional `fit` can contain an archival or unusually wide image. `creditRole: "source"` describes publisher credit when the photographer is unrecorded.
- `original` identifies the original file, or the institutional rendition where only the published rendition was independently verified. Width and height in `photo` describe the displayed full candidate. The full manifest order defines the primary photo and the subsequent gallery order for newly photographed breeds.
- `shared/index.js` associates photos by catalog slug. Historical illustrations enter the media credits catalog and the profile’s optional `illustrations` property. They do not enter `images`, affect directory cards, or count toward photograph coverage.
- The Atlas service appends only the manifest’s verified breed photos to existing photo arrays and their sources to the credits endpoint. Atlas media order and identity take precedence. Bundled preview gets the same catalog from shared data. Phase 6 requires no MongoDB schema change or persistence. Reverting the manifest entries removes their response-level additions.

## Browser delivery

`Photo` uses publisher-hosted renditions through the browser’s `srcset` and slot-aware `sizes` values. The first above-the-fold hero uses eager loading and high fetch priority. Noncritical images use lazy loading and async decoding. CSS reserves the photo frame and applies crop or containment without changing its aspect ratio. New ordinary cards use the existing verified 500 px variant where available. The Sarcidano publisher provides a single wide image, and the archival Hebridean photograph uses a square source.

Each candidate and credit link is checked before its browser use. Only absolute HTTPS remote URLs without credentials and recognized bundled image paths are used for delivery. An error advances the current photo through a finite list of direct and alternative candidates. Exhausting that list shows the accessible, aspect-ratio-preserving fallback. Choosing a different source resets the sequence. Decorative photos have empty alt text. Informative photos retain meaningful descriptions and keyboard-accessible credit links.

Remote requests go directly to the published host. The EQUIRA API has no arbitrary URL fetching or transformation endpoint. The active catalog uses Wikimedia and one stable institutional rendition from Agenzia Laore. Wikimedia can rename or throttle files. The audit distinguishes HTTP, decoding and attribution checks. [Wikimedia reuse and delivery guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/technical#Hotlinking)

## Verification

```powershell
npm run media:audit -- --images-only --output-dir .qa/media-review
npm run media:decode -- --local --output-dir .qa/media-review
npm run media:coverage -- --audit .qa/media-review/image-audit.json
```

Run the browser decode check with the frontend listening, or set `EQUIRA_TEST_URL` to its local origin. The default audit includes supporting links. For scoped reruns, `--images-only` checks every active image reference and the historical Pexels supporting links. `--cache-from` reuses same-day successful HTTP results and `--verified-only` limits decode to the Phase 6 manifest. `--refresh` reruns browser decoding. The older `media:verify` and `media:import` workflow is for the earlier Commons intake and writes its historical audit cache or Atlas data respectively. Phase 6 uses the commands above.

Cloudinary remains unnecessary for the active catalog. Account owners can review and rotate historical credentials as described in Phase 1. [Phase 1 report](PHASE_01_REPORT.md) · [Phase 6 coverage](IMAGE_COVERAGE.md)
