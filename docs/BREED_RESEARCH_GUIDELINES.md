# EQUIRA breed research guidelines

## Evidence and identity

Start with the breed’s registry or studbook, its national agriculture authority and FAO DAD-IS. Use peer-reviewed research, veterinary laboratories, university extension, conservation programmes and historical archives for claims within their expertise. Check the original document or dataset and record its edition, page or reporting year when available.

Confirm the species, named population, synonyms, country and registry. A DAD-IS filing describes a population in the reporting country. Its recorded name, measurements, activities and risk may differ from those used in the country of origin. Keep breeding criteria, observed population traits and disagreements distinct in the evidence record.

Write short original summaries. Cite each finding with a descriptive title, publisher, HTTPS URL, access date and the field or claim the source supports. Keep historical accounts, registry criteria, observations and estimates scoped to the original evidence. Record disagreements with each source and explain their differing scope or methods when known.

## Measurements and health

Record sex, population, sample year, range or point type, method and original unit where known. A registration minimum, national morphology observation or model input does not establish a typical range. A population count needs a reporting area and year. Retain its method and reliability where supplied. A national claim of risk belongs with its classification system and reporting country.

Use veterinary or peer-reviewed evidence for breed-specific conditions and predispositions. Describe what the source observed, including the limits of the sample. Keep individual assessment and testing under veterinary guidance. General feeding, exercise, grooming and hoof care belong in the care guide when breed-specific evidence is unavailable.

## Batch review and audit

1. Run the [national review script](../scripts/review-national-breed-sources.mjs) with Node to retrieve the linked DAD-IS records. The Phase 8 work cache retains matched payloads and hashes. Pass the refresh flag for a fresh observation.
2. Inspect the original evidence and add claim summaries to the [editorial research file](../scripts/phase-08-editorial-research.mjs). The batch builder also extracts a defined set of affirmative DAD-IS use flags and name variants. Keep those findings scoped to the reporting population.
3. Run the [batch builder](../scripts/build-profile-research.mjs) and [audit generator](../scripts/audit-profile-research.mjs) with Node. They regenerate the validated supplement, progress manifest and completeness report.
4. Run the automated tests and inspect the resulting profile. The audit assesses the 29 fields independently and distinguishes verified, partial, conflicting, unavailable and not applicable.

The progress manifest records source verification per slug and lists additional evidence and findings where present. A review can finish with no publishable addition. The audit reflects the catalog’s evidence as of the recorded review, including open fields for every slug.

## Photographs

Use a source that identifies the individual or breed and establishes the reuse terms of that particular image. Record the author, file page, licence, licence URL and any display crop or conversion. Keep permission and breed identity evidence together. Check Wikimedia file metadata against the description and original source. Preserve the empty gallery when those checks cannot be satisfied. [Photography guidelines](PHOTOGRAPHY_GUIDELINES.md)
