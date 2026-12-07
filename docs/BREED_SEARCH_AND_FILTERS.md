# Breed Library search and filters

The search field commits on Enter or the Search button. Clearing it removes the query while preserving other filters. Global suggestions use the same relevance system and debounce requests by 180 ms. Both surfaces abort obsolete requests and check the signal before committing each response. The server matches literal strings after canonical Unicode normalization, whitespace collapse, lowercasing, removal of combining marks and normalization of common dash substitutions. It searches existing names, verified aliases and catalog origin labels. Exact names rank first, then exact aliases, name prefixes, alias prefixes, name substrings, alias substrings, and origin matches. Ties use English locale-aware name and slug ordering.

| URL parameter | Supported values |
| --- | --- |
| `q` | Search query up to 85 characters |
| `origin`, `type`, `coat` | Actual catalog labels. Repeat a key for up to eight values in its group. |
| `height` | Exact height in hands and inches, for example `14.2` |
| `minHeight`, `maxHeight` | Optional bounds in the same notation. Choosing an exact height clears the bounds. |
| `sort` | `az`, `za`, `relevance`, `height-asc`, `height-desc`, `origin` |
| `page` | Positive integer. The index uses 12 cards per page. Requests above the last page resolve to the last available page. |
| `view` | `list` or the default grid |

Choices within a group are combined with **OR**. Search, height and different groups are combined with **AND**. Counts on country, type and coat choices include the other groups and the height and search filters. Each count ignores its own group so that visitors can see what a new selection would match. Combined origins retain the original catalog label and also support the exact component labels recorded with slash separators. The interface uses the verified origin strings directly. Verified type values supply the discovery shortcuts. Coverage is too uneven for a single conservation or weight filter, and country-to-continent classification would need a sourced mapping.

Height filtering matches any eligible reported observation or range that overlaps the selected interval at the nearest inch. Measurements are compared at the withers. Model estimates and standalone eligibility limits are excluded. Height sorting orders breeds by the shortest eligible recorded endpoint or observation and places unrecorded heights last in both directions. The result is a sort by documented values across heterogeneous sources. It does not imply an official breed average or ranking.

The client sorts and deduplicates repeatable values, normalizes default values, and drops unsupported URL keys. Meaningful changes add browser history entries, and normalization replaces the current entry. When result counts change after a search or filter, the page changes to one. Direct URLs with invalid facet values safely produce an empty match with clear actions.

## API

`GET /api/breeds` retains its existing full records, response envelope, page sizes and scalar filters for callers using the established request. Additional supported inputs are repeated facets, the new sort values and decimal-hands range bounds. For the API, `14.2 hh` is `14.5`. Shape, counts, sorting and matching are shared between bundled and Atlas reads.

- `fields=card` adds `catalogTotal` and contextual `facets` to the normal page wrapper, uses compact card fields, returns at most the first photo, and clamps pages to the valid range. The first photo preserves stored Atlas precedence and Phase 6 supplementation.
- `fields=suggestion` returns name, slug and origin only. The global search uses this projection.
- Requests without a projection retain full breed records. The other public endpoints and database schemas are unchanged.

Atlas search and filtering use a read-only projection of the finite breed catalog and one slug lookup for requested card photos or full records. Compact photo lookup uses the existing unique slug index and a one-photo projection. Search terms are never evaluated as regular expressions or passed as Mongo operators. The public validation and rate limits are unchanged. [API mode parity](../.qa/phase-07/api-parity.json)
