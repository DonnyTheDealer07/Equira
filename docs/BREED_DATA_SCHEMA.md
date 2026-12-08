# Breed data schema

The base catalog remains in shared/data/breeds.json, enriched by the existing aliases, findings, national reports, morphology data and verified media overlay. All 207 slugs retain their identity. Earlier research and photographs retain their sources and order. The [Phase 8 supplement](../shared/data/phase-08-research.json) maps existing catalog slugs to additional findings.

| Field | Meaning |
| --- | --- |
| id, field, status | Stable per-profile identifier, topic, and documented, conflicting, undocumented or not-applicable status. |
| title, text, checkedOn | Plain-text editorial summary and review date. |
| sources | HTTPS references with title, publisher and access date for Phase 8 additions. Existing records can carry title and URL alone. |
| auditFields | Optional finer-grained fields supported by the statement. |
| milestones | Optional chronologically ordered years and summaries. The parent finding carries the citations. |
| related | Existing slugs with the reason for their relevance. The parent finding supplies the citation. |

The generator validates dates, nonempty fields, reference protocols and uniqueness, milestone order, and related slug membership. Duplicate finding IDs within a breed fail validation. React renders the findings as text and discards malformed reference links.

## Measurements and conservation

Measurements retain dimension, kind, original unit, basis, optional sex, and either one positive value or an ordered range. Existing ranges and observations normalize through the shared conversion utility when a legacy record is read. Approximation markers show where conversion rounds. Individual observations and eligibility limits retain explicit labels. A national count uses minimum, maximum, year, method and reliability where available. National FAO DAD-IS risk labels apply to their reporting country.

The [research audit](BREED_RESEARCH_AUDIT.md) records each catalog slug and field status. It lives outside the API response and does not contribute a visitor-facing score.

## API and database

The existing detail and lookup endpoints apply the same supplement after retrieving an existing breed from Atlas or preview. The overlay merges findings by ID and preserves newer stored review dates. Directory lists and cards retain their existing response shapes. The supplement ships with the API and requires no new collection, index or per-section database query.

Phase 8 proposes zero database writes. A reviewed backend release picks up the overlay from its revision. Any later decision to persist findings would require a read-only plan listing the exact IDs and fields, explicit authorization, and a BSON Extended JSON backup. A rollback would match the intended post-write values before restoring affected fields from the backup. Reverting the application revision rolls back the current overlay.
