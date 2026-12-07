# EQUIRA content audit

Audit date 2026-11-22.

| Measure | Count |
| --- | ---: |
| Catalog entries audited | 207 |
| Entries with curated breed-specific research notes | 97 |
| Curated breed research sections | 118 |
| Entries with a checked national record | 200 |
| National records with usable dated population figures | 185 |
| Profiles with source-specific measurement records | 156 |
| Profiles with structured findings or recorded gaps | 102 |
| Profiles meeting research completion criteria | 0 |
| Profiles with photography | 162 |
| Profiles with photo placeholders | 45 |
| Internal reference or citation-format issues | 0 |

A complete profile has field-level citations or a sourced reason why a field does not apply across every tracked category, with no unresolved conflicts. A reviewed gap records a source that was checked and supplied no usable figure. Legacy content and inherited research notes remain available while claim-level review proceeds.

The research panels display country, risk, dated population, distribution and documented programmes where supplied. National figures stay separate from breed origin. A national register, survey and census can cover different sets of animals. Notes cite their breed-specific references.

## Field coverage

| Field | Sourced | Legacy | Model only | Reviewed gap | Conflicting | Inapplicable | Unreviewed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| identity | 3 | 0 | 0 | 0 | 0 | 0 | 204 |
| history | 9 | 17 | 0 | 0 | 0 | 0 | 181 |
| conformation | 12 | 22 | 0 | 0 | 0 | 0 | 173 |
| coat | 6 | 94 | 0 | 0 | 0 | 0 | 107 |
| temperament | 7 | 5 | 0 | 0 | 0 | 0 | 195 |
| performance | 2 | 0 | 0 | 0 | 0 | 0 | 205 |
| uses | 0 | 165 | 0 | 0 | 0 | 0 | 42 |
| care | 1 | 0 | 0 | 0 | 0 | 0 | 206 |
| health | 5 | 2 | 0 | 0 | 0 | 0 | 200 |
| breeding | 2 | 0 | 0 | 0 | 0 | 0 | 205 |
| conservation | 172 | 0 | 0 | 0 | 0 | 0 | 35 |
| facts | 0 | 75 | 0 | 0 | 0 | 0 | 132 |
| height | 144 | 2 | 9 | 51 | 0 | 0 | 1 |
| weight | 113 | 0 | 16 | 75 | 0 | 0 | 3 |
| exercise | 0 | 0 | 0 | 0 | 0 | 0 | 207 |
| lifespan | 0 | 0 | 0 | 0 | 0 | 0 | 207 |

## Educational reference checks

- 3 learning guides, 10 timeline entries, 12 coat references and 21 fact cards were included.
- 172 breed entries have a documented national risk category.
- 151 supporting external citations were checked separately from the national records. 80 could not be verified by the HTTP check.

## Results for the 22 November review

| Measure | Before | After |
| --- | ---: | ---: |
| Catalog entries | 207 | 207 |
| Profiles with a displayed height figure | 112 | 155 |
| Profiles with a displayed weight figure | 102 | 129 |
| Profiles with history in an existing field or a sourced finding | 20 | 26 |
| Profiles with conformation in an existing field or a sourced finding | 24 | 34 |
| Profiles with temperament in an existing field or a sourced finding | 5 | 12 |
| Profiles with health in an existing field or a sourced finding | 4 | 7 |
| Profiles with breed-specific care in a sourced finding | 0 | 1 |
| Profiles with photography | 161 | 162 |
| Profiles using a labelled photo placeholder | 46 | 45 |

The height and weight display totals include labelled feeding-model reference values. The field coverage table identifies the 144 profiles with source-specific height records and the 113 with source-specific weight records apart from the model-only state. The review added 48 individually cited findings across 25 profiles. Four questionable national values remain recorded as review items for Highland Pony, Kathiawari and Kerry Bog Pony.

- Atlas updates reached 206 distinct breed documents, one timeline document and one fact document. One photo record was inserted. Each mutation batch wrote an Extended JSON backup under `.media-work/`. A repeated apply and the database drift check returned zero pending changes.
- `npm run check`, the 11 automated tests, and the production build passed. Brave rendered all 207 breed pages and 207 directory cards and covered desktop and mobile filters, comparison, measurement display, credits and fallback behaviour.
- The image audit found zero broken image URLs. All 327 external image URLs and 43 bundled WebP files decoded in Brave. The command returned a failing status for three HTTP 403 Pexels attribution links. [Image audit](IMAGE-AUDIT.md) · [Photograph coverage](PHOTO-COVERAGE.md)

### Outstanding research

- 52 profiles still have no displayed height and 78 have no displayed weight. Another 9 height profiles and 16 weight profiles have feeding-model references as their only figures. Two height profiles have figures inherited from the original catalog that need a direct source citation.
- Breed-specific exercise and lifespan evidence remains unreviewed for all 207 profiles. Care needs further research on 206 profiles. History, conformation, temperament, health and the other categories are tracked below by breed. No profile meets the audit’s research completion criteria.
- 45 profiles still need a correctly identified photograph with verifiable reuse terms. Two older Norwegian Fjord Horse Registry links returned HTTP 404 and the profile now also cites the current Norwegian breeding plan and the Norwegian Fjord Horse Center. [Photography gaps](PHOTO-COVERAGE.md) · [Norway’s breeding plan](https://fjordhest.net/blogg/wp-content/uploads/2026/05/Fjordhest-avlsplan-2026-en-GBpaccepted-2.pdf) · [Norwegian Fjord Horse Center](https://norskfjordhestsenter.no/en/norwegian-fjord-horse)

## Per-breed audit

| Breed | National record | Cited notes | Photos | Fields needing review or more evidence |
| --- | --- | ---: | ---: | --- |
| Akhal-Teke | Turkmenistan · 2004 | 0 | 2 | identity, history (legacy), coat, performance, uses (legacy), care, breeding, conservation, facts, exercise, lifespan |
| American Paint Horse | Germany · 2024 | 0 | 1 | identity, conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| American Quarter Horse | Germany · 2024 | 0 | 3 | identity, history (legacy), conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| American Saddlebred | Canada · 2022 | 0 | 1 | identity, coat (legacy), temperament, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Andalusian | Spain · 2025 | 0 | 3 | identity, history (legacy), conformation (legacy), coat (legacy), temperament (legacy), performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Andravida | Greece · 2004 | 0 | 0 | identity, history, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Anglo-Arabe | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Appaloosa | Canada · 2022 | 0 | 3 | identity, conformation (legacy), temperament, performance, uses (legacy), care, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| AQPS | France · 2021 | 2 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Arabian | Unavailable | 2 | 3 | identity, history (legacy), conformation (legacy), coat (legacy), temperament (legacy), performance, uses (legacy), care, health (legacy), breeding, conservation, facts (legacy), weight (model only), exercise, lifespan |
| Ardennais | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Asturcón | Spain · 2025 | 0 | 1 | identity, history, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Australian Draught Horse | Australia | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Australian Pony | Australia · 2022 | 1 | 0 | identity, history, coat, temperament, uses, care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Australian Stock Horse | Australia | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Australian Waler | Australia · 2022 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Auxois | France · 2021 | 2 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Azteca | Mexico · 2026 | 1 | 1 | identity, history (legacy), conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Baixadeiro | Brazil | 1 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, conservation, facts, exercise, lifespan |
| Barbe | Morocco · 1992 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, conservation, facts, exercise, lifespan |
| Basuto Pony | Lesotho | 1 | 1 | identity, history (legacy), conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Belgian Draft | Belgium · 2013 | 1 | 1 | identity, history, conformation (legacy), coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, exercise, lifespan |
| Bhimthadi | India | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Bhotia Pony | India · 2022 | 1 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, facts, exercise, lifespan |
| Boulonnais | France · 2021 | 2 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Brasileiro de Hipismo | Brazil · 2024 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Breton | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Burguete | Spain · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Caballo de Deporte Español | Spain · 2025 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Caballo de las Retuertas | Spain · 2025 | 1 | 0 | identity, history, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Caballo de Monte de País Vasco | Spain · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (model only), weight (model only), exercise, lifespan |
| Cabalo de Pura Raza Galega | Spain · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Camargue | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Campeiro | Brazil · 2024 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Campolina | Brazil · 2024 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Canadian | Canada · 2022 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Caspian Horse | United Kingdom · 2021 | 0 | 1 | identity, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Castillonnais | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Cavall Mallorquí | Spain · 2025 | 2 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Cavall Menorquí | Spain · 2025 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, weight (model only), exercise, lifespan |
| Cavall Pirinenc Català | Spain · 2025 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (model only), weight (model only), exercise, lifespan |
| Cavallino della Giara | Italy · 2024 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Cavallino di Monterufoli | Italy · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Cavallo Agricolo Italiano da Tiro Pesante Rapido | Italy · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Cavallo Appenninico | Italy · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Cavallo Bardigiano | Italy · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Cavallo del Catria | Italy · 2024 | 1 | 0 | history, conformation, performance, uses (legacy), care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Cavallo del Ventasso | Italy · 2024 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Cavallo Maremmano | Italy · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Cavallo Pentro | Italy · 2024 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Cavallo Romano della Maremma Laziale | Italy · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Cavallo Siciliano | Italy · 2024 | 0 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Ceskomoravsky belgicky kun | Czechia · 2025 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Cesky sportovni pony | Czechia · 2025 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Cesky teplokrevnik | Czechia · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Cheval Corse | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Cheval de race Auvergne | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Cheval du Vercors de Barraquand | France · 2021 | 2 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Chummarti | India | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Cleveland Bay Horse | United Kingdom · 2025 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Clydesdale | United Kingdom · 2025 | 0 | 2 | identity, history (legacy), conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Cob normand | France · 2021 | 1 | 1 | identity, coat (legacy), performance, uses (legacy), health, facts, exercise, lifespan |
| Coffin Bay Pony | Australia | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Comtois | France · 2021 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Connemara Pony | Ireland · 2024 | 1 | 2 | identity, history, conformation, temperament, performance, uses (legacy), care, health, facts, exercise, lifespan |
| Criollo | Brazil · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Croatian Coldblood horse | Croatia · 2024 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Croatian Posavina horse | Croatia · 2024 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Dales Pony | United Kingdom · 2025 | 0 | 1 | identity, history, coat (legacy), performance, uses (legacy), care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Dansk Varmblod | Denmark · 1998 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, height (model only), weight (model only), exercise, lifespan |
| Darkhad | Mongolia · 2018 | 1 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Dartmoor Pony | United Kingdom · 2025 | 0 | 1 | history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Deccani | India · 1988 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Den Jydske Hest | Denmark · 2023 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Doelahest | Norway · 2024 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Dosanko | Japan · 2008 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Dutch Warmblood | Netherlands · 2024 | 0 | 1 | identity, history (legacy), conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Eriskay Pony | United Kingdom · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Exmoor Pony | United Kingdom · 2025 | 0 | 1 | identity, history, conformation (legacy), coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Falabella | Argentina · 1993 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, exercise, lifespan |
| Fell Pony | United Kingdom · 2025 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Franches-Montagnes | Switzerland · 2017 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Frederiksborgheste | Denmark · 2023 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Friesian | Unavailable | 2 | 3 | identity, history (legacy), conformation (legacy), coat (legacy), temperament (legacy), performance, uses (legacy), care, breeding, conservation, facts (legacy), height (legacy), weight (model only), exercise, lifespan |
| Galshar | Mongolia · 2018 | 1 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Garrano | Portugal · 2026 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Gidrán | Hungary · 2022 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Gotlandruss | Sweden · 2023 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Groninger Paard | Netherlands · 2025 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Hackney | United Kingdom · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Hackney Pony | United Kingdom | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Haflinger | Italy · 2024 | 0 | 3 | identity, history (legacy), conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Hanoverian | Unavailable | 2 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, height (model only), weight (model only), exercise, lifespan |
| Hebridean Pony | United Kingdom | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Henson | France · 2021 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Highland Pony | United Kingdom · 2025 | 0 | 1 | identity, history, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan, fao-height-review (figure needs verification) |
| Hispano-Árabe | Spain · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Hispano-Bretón | Spain · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Holsteiner | Croatia | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, height (model only), weight (model only), exercise, lifespan |
| Icelandic Horse | Iceland · 2024 | 0 | 3 | identity, history (legacy), conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health (legacy), breeding, facts (legacy), exercise, lifespan |
| Irish Cob | Ireland · 2011 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, height (model only), weight (model only), exercise, lifespan |
| Irish Draught | Ireland · 2024 | 0 | 1 | identity, history, coat (legacy), temperament, performance, uses, care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Irish Sport Horse | Ireland · 2012 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts (legacy), exercise, lifespan |
| Jaca Navarra | Spain · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Kaapse Boerperd | South Africa · 2026 | 1 | 1 | identity, history (legacy), conformation, coat, temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Kachchhi Sindhi | India · 2022 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Kathiawari | India · 2022 | 1 | 1 | identity, history, conformation (legacy), coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan, fao-height-review (figure needs verification) |
| Kerry Bog Pony | Ireland · 2024 | 0 | 1 | identity, conformation, coat (legacy), performance, uses, care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan, fao-height-review (figure needs verification) |
| Kisbéri-Félvér | Hungary · 2022 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Kiso | Japan · 2008 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, conservation, facts, exercise, lifespan |
| Knabstrupper | Denmark · 2023 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Konik polski | Poland · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Kun Kinsky | Czechia · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| L'arabe-barbe | Morocco · 2019 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Lac La Croix Indian Pony | Canada · 2017 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Landais | France · 2021 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Lavradeiro | Brazil · 1992 | 2 | 1 | history, coat (legacy), temperament, performance, uses, care, health, breeding, conservation, facts, exercise, lifespan |
| Lipizzaner | Austria · 2023 | 0 | 2 | identity, history, conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Losina | Spain · 2025 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Lusitano | Portugal · 2026 | 0 | 2 | identity, history, conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Małopolski | Poland · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Mangalarga | Brazil · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Mangalarga Marchador | Brazil · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Manipuri Pony | India · 2022 | 2 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, exercise, lifespan |
| Marajoara | Brazil · 1992 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, exercise, lifespan |
| Marismeña | Spain · 2025 | 2 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Marwari | India · 2022 | 0 | 3 | identity, history, conformation (legacy), coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Mérens | France · 2021 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Misaki | Japan · 2008 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, conservation, facts, weight (reviewed gap), exercise, lifespan |
| Missouri Fox Trotter | Unavailable | 2 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, weight, exercise, lifespan |
| Miyako | Japan · 2008 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, weight (reviewed gap), exercise, lifespan |
| Monchina | Spain · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Mongol Aduu | Mongolia · 2018 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Moravsky teplokrevnik | Czechia · 2025 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Morgan | Canada · 2022 | 0 | 1 | identity, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Murgese | Italy · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Murinsulaner horse | Croatia · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Mustang | Unavailable | 2 | 3 | identity, history (legacy), conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, height, weight, exercise, lifespan |
| Myngad | Mongolia | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Napoletano | Italy · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Nederlands Trekpaard | Netherlands · 2025 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| New Forest Pony | United Kingdom · 2025 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, weight (model only), exercise, lifespan |
| Newfoundland Pony | Canada · 2017 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), exercise, lifespan |
| Noma | Japan · 2008 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, weight (reviewed gap), exercise, lifespan |
| Nóniusz | Hungary · 2022 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Nooitgedachter | South Africa · 2026 | 3 | 0 | identity, history (legacy), conformation (legacy), coat, temperament (legacy), performance, uses (legacy), care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Nordestino | Brazil | 1 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, conservation, facts, exercise, lifespan |
| Nordlandshest lyngshest | Norway · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Nordsvensk Brukshäst | Sweden · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Noriker | Austria · 2021 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Norsk kaldblodstraver | Norway · 2022 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Norwegian Fjord Horse | Norway · 2024 | 0 | 2 | identity, conformation (legacy), coat (legacy), temperament (legacy), performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Oldenburg | Unavailable | 2 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, height (model only), weight (model only), exercise, lifespan |
| Ondorshil | Mongolia · 2019 | 0 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Pantaneiro | Brazil · 2024 | 2 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, exercise, lifespan |
| Paso Fino | Australia · 2022 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Percheron | France · 2021 | 0 | 3 | identity, history, conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Persano | Italy · 2024 | 1 | 2 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Peruvian Paso | Peru · 2003 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, exercise, lifespan |
| Pindos | Greece · 2023 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Piquira Pônei | Brazil · 2024 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Poitevin | France · 2021 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Polski koń sportowy | Poland · 2021 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Ponei da Terceira | Portugal · 2026 | 2 | 0 | identity, conformation, coat, performance, uses (legacy), care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Poney français de selle | France · 2021 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts (legacy), exercise, lifespan |
| Pony di Esperia | Italy · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Português de Desporto | Portugal · 2024 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, height (model only), weight (model only), exercise, lifespan |
| Pottoka | Spain · 2025 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Puro Sangue Orientale | Italy · 2023 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Puruca | Brazil | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, exercise, lifespan |
| SA Boerperd | South Africa · 2026 | 2 | 0 | identity, history (legacy), conformation (legacy), coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| SA Miniature Horse | South Africa · 2026 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Salernitano | Italy · 2024 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Sanfratellano | Italy · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, weight (reviewed gap), exercise, lifespan |
| Sarcidano | Italy · 2024 | 0 | 0 | identity, history, conformation, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Schweizer Warmblut | Switzerland · 2017 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts (legacy), exercise, lifespan |
| Sella Italiano | Italy · 2023 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Selle français | France · 2021 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, facts (legacy), exercise, lifespan |
| Shagya Arab | Hungary · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Shetland Pony | United Kingdom · 2025 | 0 | 2 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, weight (model only), exercise, lifespan |
| Shire | Netherlands | 0 | 3 | identity, history, conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, conservation, facts, height (legacy), weight (model only), exercise, lifespan |
| Skyros Pony | Greece · 2023 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Śląski | Poland · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Slezsky norik | Czechia · 2025 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Sorraia | Portugal · 2026 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Spiti Pony | India · 2022 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Standardbred | Australia | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Starokladrubsky kun | Czechia · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Suffolk Punch | Australia · 2022 | 0 | 1 | identity, history, conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Suomenhevonen | Finland · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Svensk ardennerhäst | Sweden · 2024 | 1 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Tennessee Walking Horse | Australia · 2022 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Tes | Mongolia · 2018 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, exercise, lifespan |
| Thoroughbred | Italy · 2023 | 0 | 1 | identity, history (legacy), conformation (legacy), coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, height (model only), weight (model only), exercise, lifespan |
| Tokara Pony | Japan · 2008 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, conservation, facts, exercise, lifespan |
| Tolfetano | Italy · 2024 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Trait du nord | France · 2021 | 0 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Trakehner | France · 2021 | 0 | 1 | identity, history (legacy), conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Trotador Español | Spain · 2025 | 1 | 0 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, weight (model only), exercise, lifespan |
| Trottatore Italiano | Italy · 2023 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |
| Trotteur français | France · 2021 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses, care, health, breeding, facts (legacy), exercise, lifespan |
| Tsushima | Japan · 2008 | 2 | 0 | identity, history, conformation, temperament, performance, uses, care, health, breeding, conservation, facts, weight (reviewed gap), exercise, lifespan |
| Vlaamperd | South Africa · 2026 | 1 | 0 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), weight (reviewed gap), exercise, lifespan |
| Welsh Pony | Unavailable | 2 | 1 | identity, history, conformation, coat, temperament, performance, uses (legacy), care, health, breeding, conservation, facts, weight, exercise, lifespan |
| Wielkopolski | Poland · 2025 | 1 | 1 | identity, history, conformation, coat (legacy), temperament, performance, uses (legacy), care, health, breeding, facts (legacy), exercise, lifespan |
| Yonaguni | Japan · 2008 | 0 | 1 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, conservation, facts, weight (reviewed gap), exercise, lifespan |
| Zaniskari Pony | India · 2022 | 0 | 0 | identity, history, conformation, coat, temperament, performance, uses, care, health, breeding, facts, height (reviewed gap), weight (reviewed gap), exercise, lifespan |

