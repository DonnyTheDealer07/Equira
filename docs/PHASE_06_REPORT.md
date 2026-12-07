# EQUIRA Phase 06 Report

Photography, Image Coverage and Media Infrastructure · 7 December 2026

## 1. Phase Status

**PARTIALLY COMPLETE.** The Phase 6 technical implementation is complete (**100% of the scoped code, integration, documentation and audit deliverables**). Verified photograph coverage is **171 of 207 breeds (82.61%)**. Eleven authentic photographs closed nine gaps. Thirty-six profiles still display a labelled fallback, so the ideal 207-breed target remains open.

- **PASS** · All 207 breeds and their non-media data were preserved. Both catalog modes include the new images. The scoped audit of active image references found zero broken images or invalid credits. Desktop and mobile browser regressions, the full catalog sweep and read-only Atlas verification passed. The full supporting-link audit recorded access restrictions separately.
- **FAIL** · The 100% photographic coverage target remains open. The mobile home page measured above the CLS goal of 0.10. The full supporting-page audit flagged six links, including the three historical Pexels HTTP 403 responses.
- **NOT TESTED** · Dedicated screen-reader speech, native Safari and production field metrics. Phase 5 artifacts were unavailable in this checkout.

## 2. Previous Phase Verification

The available Phase 1–4 reports, design system, navigation and architecture were examined. The Phase 2 report is effectively empty, with separate prior Atlas and QA evidence available. The checkout contains neither a Phase 5 report, a homepage specification, nor identifiable Phase 5 QA exports. The existing homepage implementation and a fresh baseline established the layout, photographs, routes and animations available here.

Before the media changes, lint, 17 tests, the production build, package audit, development and preview startup, all 14 API endpoints and the read-only Atlas fingerprint check passed. Phase 6 fixed layout jumps during route loading and enlarged the comparison heading links flagged by axe. No previous Phase 5 finding or screenshot could be independently verified.

## 3. Initial Media Audit

| Measure | Baseline |
| --- | ---: |
| Total distinct breed profiles | 207 |
| Profiles with photographs | 162 |
| Profiles with the labelled fallback | 45 |
| Media records | 202 |
| Bundled files | 43 |
| External direct image URLs and renditions | 327 |
| Broken direct or bundled image references | 0 of 370 |
| Inaccessible supporting URLs | 3 |
| Duplicate breed photo identities | 0 |

Historical Commons and local credits were preserved. The known Pexels 403 responses affected two source pages and the license page. The baseline had 12 photograph records with a primary asset below 500 px, from 223 to 495 px. Rare materials include Cavall Mallorquí and Kisbéri félvér images. All 43 bundled WebP files passed file-signature and image decode checks. [Baseline HTTP audit](../.qa/phase-06/IMAGE-AUDIT.md) · [Missing breeds at baseline](../.qa/phase-06/missing-breeds.json) · [Preservation evidence](../.qa/phase-06/preservation.json)

## 4. Photograph Research Methodology

Every missing breed received an individual exact-name search and Openverse query. Searches used source-country spelling, alternate names such as Orinis Ilias, Western Isles Pony, Nooitgedacht Pony and Taishū, and registered animal names where available. Wikimedia Commons file revisions, Flickr originals, FAO DAD-IS, national agricultural and conservation offices, breed registries, university collections and historical publications supplied evidence. Openverse results were discovery leads.

Original captions and authorship led the identity review. Registered horse records and independent captions resolved ambiguous named animals. An image was held when only its country, colour, resemblance or a derivative label was known. Each accepted asset had a documented reuse basis, creator or publisher credit, primary source link, license reference and decoded dimensions. Source rights and delivery metadata were reviewed independently. Research is limited to located public records and the verification date. No rights holder was contacted. [Research log](../.qa/phase-06/research-log.json) · [Commons metadata](../.qa/phase-06/commons-candidates.json) · [Image coverage and unresolved cases](IMAGE_COVERAGE.md)

## 5. Newly Acquired Breed Photographs

All entries were verified **7 December 2026**. The dimensions show the primary delivered image followed by the original dimensions where the publication provides them.

| Breed and catalog slug | Photograph and credit | Reuse terms | Delivered / original dimensions | Identity and files |
| --- | --- | --- | --- | --- |
| Caballo de Deporte Español · `caballo-de-deporte-espanol` | Nereo at the Badminton Horse Trials · Henry Bucklow / Lazy Photography (Sffubs) | [CC BY-SA 3.0](<https://creativecommons.org/licenses/by-sa/3.0/>) | 1280×1920 / 2073×3110 | The photographer names Nereo at Badminton. The Spanish Equestrian Federation identifies Nereo as a registered Caballo de Deporte Español. [Source](<https://commons.wikimedia.org/wiki/File:Andrew_Nicholson_Nereo_Staircase_Badminton_2010.jpg>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Andrew_Nicholson_Nereo_Staircase_Badminton_2010.jpg/1280px-Andrew_Nicholson_Nereo_Staircase_Badminton_2010.jpg>) |
| Cavall Pirinenc Català · `cavall-pirinenc-catala` | Cavall Pirinenc Català at Fontlletera · Montesita | [CC BY-SA 4.0](<https://creativecommons.org/licenses/by-sa/4.0/>) | 1280×960 / 1600×1200 | Montesita classified the photograph as Cavall Pirinenc Català in the original Commons upload. Spain’s agricultural ministry confirms the breed and its regional population. [Source](<https://commons.wikimedia.org/wiki/File:Cavalls_prop_de_Font_Lletera_20210612.jpg>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Cavalls_prop_de_Font_Lletera_20210612.jpg/1280px-Cavalls_prop_de_Font_Lletera_20210612.jpg>) |
| Hebridean Pony · `hebridean-pony` | Hebridean Pony, 1905 · William Ridgeway, published source | [Public domain](<https://creativecommons.org/publicdomain/mark/1.0/>) | 1280×1277 / 1552×1548 | The original printed plate labels the pony as Hebridean. The book and its photographic plate were published in 1905. The photographer is unnamed. [Source](<https://commons.wikimedia.org/wiki/File:Hebridean_pony_1905.jpg>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Hebridean_pony_1905.jpg/1280px-Hebridean_pony_1905.jpg>) |
| L'arabe-barbe · `l-arabe-barbe` | Chestnut Arab-Barb near Tozeur · Tsaag Valren | [CC BY-SA 4.0](<https://creativecommons.org/licenses/by-sa/4.0/>) | 1280×960 / 4000×3000 | The photographer labels her own image a chestnut Arabe-barbe photographed near Tozeur. This is a side profile from the established Arab-Barb population in Tunisia. [Source](<https://commons.wikimedia.org/wiki/File:Arabe-barbe_alezan,_Tozeur.jpg>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Arabe-barbe_alezan%2C_Tozeur.jpg/1280px-Arabe-barbe_alezan%2C_Tozeur.jpg>) |
| Marismeña · `marismena` | Marismeña mares and foals at the Saca de las Yeguas · simonsimages | [CC BY 2.0](<https://creativecommons.org/licenses/by/2.0/>) | 1280×970 / 1600×1212 | Agraria identifies the exact Flickr image as Marismeña. Spain’s biodiversity inventory identifies the mares and foals driven at the annual event as Marismeña. [Source](<https://www.flickr.com/photos/simonsimages/14587429275/>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Saca_de_las_Yeguas_%2814587429275%29.jpg/1280px-Saca_de_las_Yeguas_%2814587429275%29.jpg>) |
| Moravsky teplokrevnik · `moravsky-teplokrevnik` | Moravian Warmblood stallion Richard G · Pavel Fric | [CC BY-SA 4.0](<https://creativecommons.org/licenses/by-sa/4.0/>) | 1280×802 / 3720×2332 | The association’s stallion catalog and the breeder both identify Furioso XIV MT, also named Richard G, as a Moravian Warmblood. [Source](<https://commons.wikimedia.org/wiki/File:Furioso_XIV_MT-Richard,_G_h%C5%99ebec.jpg>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Furioso_XIV_MT-Richard%2C_G_h%C5%99ebec.jpg/1280px-Furioso_XIV_MT-Richard%2C_G_h%C5%99ebec.jpg>) |
| Moravsky teplokrevnik · `moravsky-teplokrevnik` | Moravian Warmblood mare Przedswit Kontana · Pavel Fric | [CC BY-SA 4.0](<https://creativecommons.org/licenses/by-sa/4.0/>) | 1280×854 / 2048×1366 | The photographer identifies Przedswit Kontana and the show signage names the breed. The 2022 Trenčín show report identifies her as a Moravian Warmblood. [Source](<https://commons.wikimedia.org/wiki/File:Przedswit_Kontana,_klisna,_hn%C4%9Bd%C3%A1_linie.jpg>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Przedswit_Kontana%2C_klisna%2C_hn%C4%9Bd%C3%A1_linie.jpg/1280px-Przedswit_Kontana%2C_klisna%2C_hn%C4%9Bd%C3%A1_linie.jpg>) |
| Nordestino · `nordestino` | Nordestino horse in the caatinga · Euzeli Cipriano dos Santos Junior | [CC BY-SA 4.0](<https://creativecommons.org/licenses/by-sa/4.0/>) | 1032×774 / 1032×774 | The photographer’s original asset caption explicitly identifies this horse as Cavalo Nordestino in the caatinga. [Source](<https://commons.wikimedia.org/wiki/File:CavaloNordestino_original_euzeli2.jpg>) · [Direct image](<https://upload.wikimedia.org/wikipedia/commons/b/b6/CavaloNordestino_original_euzeli2.jpg>) |
| Nordestino · `nordestino` | Chestnut Crioulo Nordestino · Anthony Paul Couto Ferreira | [CC BY-SA 4.0](<https://creativecommons.org/licenses/by-sa/4.0/>) | 1280×983 / 2902×2228 | The photographer’s original asset caption identifies it as a Brazilian Crioulo Nordestino. [Source](<https://commons.wikimedia.org/wiki/File:Cavalo_crioulo_nordestino_de_cor_castanha.jpg>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Cavalo_crioulo_nordestino_de_cor_castanha.jpg/1280px-Cavalo_crioulo_nordestino_de_cor_castanha.jpg>) |
| Pantaneiro · `pantaneiro` | Pantaneiro horses near Corumbá · Flávio André/MTur | [Public Domain Mark 1.0](<https://creativecommons.org/publicdomain/mark/1.0/>) | 1280×853 / 5184×3456 | The original Ministry of Tourism asset identifies Cavalo Pantaneiro at Corumbá. The breed association independently documents Pantaneiro as a registered breed. [Source](<https://www.flickr.com/photos/mturdestinos/40832644164/>) · [Direct image](<https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Flavio_Andr%C3%A9_Cavalo_Pantaneiro_Corumba_MS_%2840832644164%29.jpg/1280px-Flavio_Andr%C3%A9_Cavalo_Pantaneiro_Corumba_MS_%2840832644164%29.jpg>) |
| Sarcidano · `sarcidano` | Sarcidano horses at Foresta Burgos · Agenzia Laore Sardegna | [CC BY 3.0 Italy](<https://creativecommons.org/licenses/by/3.0/it/>) | 1920×540 / institutional rendition | The Regione Autonoma della Sardegna biodiversity inventory explicitly identifies the photographed group as Cavallo del Sarcidano. The publishing agency applies CC BY 3.0 Italy unless an asset states otherwise. The page names no photographer or separate restriction. [Source](<https://www.biodiversitasardegna.it/laore/it/agrobiodiversita/repertorio-regionale/risorsa/Cavallo-del-Sarcidano/>) · [Direct image](<https://www.biodiversitasardegna.it/laore/.galleries/img-risorse/cavallosarcidano01.jpg?__scale=w:1920,h:540,t:2,c:transparent>) |

Public-domain Hebridean imagery is a photographic plate published in 1905. The archive names William Ridgeway as the publication source and records no photographer. The 1891 Deccani drawing by John Lockwood Kipling is published in **Historical Illustrations** and linked in credits. It adds no photograph coverage. [Deccani illustration](https://commons.wikimedia.org/wiki/File:Deccani_pony_by_Kipling.jpg) · [Hebridean printed plate](https://www.biodiversitylibrary.org/page/19938655) · [Verified manifest](../shared/data/verified-media.json)

## 6. Unresolved Breed Photographs

| Breed | Finding |
| --- | --- |
| Andravida | The Commons file Andravida 2022 (2) shows a town scene. Amalthia identifies the breed, but no reusable original photo was located. |
| Australian Pony | Stud book and event photos surfaced. The Commons Australian Pony page did not establish both exact registered breed and suitable reuse for a candidate. Australian Riding Pony refers to a separate breed. |
| Baixadeiro | UEMA dissertation documents the breed. No compatible asset-level permission was established for its photographs. |
| Bhimthadi | Indian breed records confirm Bhimthadi. Searches also surfaced imagery under historical Deccan labels and images without asset rights. The archival Deccan drawing cannot establish a Bhimthadi photograph. |
| Bhotia Pony | Commons packhorse images from Bhutan do not name the Indian Bhotia Pony. Current breed records do not identify those animals. |
| Caballo de las Retuertas | CSIC documents the Retuertas herd, but no sufficient grant was found for its exact photos. The Saca de las Yeguas image cleared for Marismeña was rejected here. |
| Campeiro | Portuguese searches for Cavalo Campeiro and Marchador das Araucárias found breed documentation and image leads without an asset-level release. |
| Cavallo del Catria | Commons candidates had qualified or uncertain identification. The breeder association confirms the breed, but no qualifying permission was located for its exact photographs. |
| Cavallo del Ventasso | RARE and Emilia-Romagna documents present the breed. They did not establish permission for the individual matched photograph. |
| Cavallo Pentro | Italian breed and conservation searches produced named photos and reposts with no verified original photographer grant. |
| Cavallo Siciliano | Siciliano indigeno searches also surfaced named Sicilian breeds such as Sanfratellano. The exact catalog population and photo rights were not both confirmed. |
| Ceskomoravsky belgicky kun | Veterinary university teaching material identifies the breed. Generic Belgian Draft photos fail the specific Czech-Moravian identification, and the teaching photo rights were unverified. |
| Cesky sportovni pony | ASCHK identified the stud book and breed. Published associated imagery lacked a confirmed compatible release. |
| Chummarti | Registry and Chummarti or Spiti-area leads did not establish exact identification or sufficiently licensed original photographs. |
| Coffin Bay Pony | FEI shows a clearly identified pony credited to the Coffin Bay Pony Society. No suitable reuse release accompanies the asset. |
| Darkhad | The Commons lead Darkhad, Bayanday, Ulsanmantar names a location. Neither the photo nor generic Darkhad Valley photographs establish the horse strain. |
| Deccani | Kipling’s archival work establishes a historical Deccan pony drawing. No licensed, exact photographic asset was found. |
| Galshar | Native-name and Gal Shar studies or standards distinguished the strain. Generic Mongolian racehorse photos had no exact tie, and institutional photographs lacked confirmed reuse. |
| Kachchhi Sindhi | Registration and agricultural reports identify the breed. Associated documentary pictures lacked an attributable original image with sufficient reuse permission. |
| Marajoara | Embrapa documents the horse. A returned Wikimedia/Openverse item was a karyotype, and no matching reusable portrait was found. |
| Myngad | Standards and Myngad or Myangad search leads distinguish the local strain. Mongolian horse or district imagery without exact captions failed identity. |
| Nooitgedachter | The Breeders’ Society and FAO identify the Nooitgedacht Pony. No reviewed primary image had an explicit grant for website reuse. |
| Ondorshil | Ondorshil, Öndörshil and native-script searches found breed and place records. District photographs did not establish exact horse identity or reuse. |
| Piquira Pônei | ABCC’s Piquira gallery and catalog identify the breed but did not establish a compatible grant for the pictured ponies. |
| Ponei da Terceira | University of the Azores coverage identifies the native pony and foals. No asset-specific reuse release was confirmed. |
| Português de Desporto | Stud book and sport results identify the C.P.D. population. Event photographs with generic sport horse captions or without creator grants did not qualify. |
| Puro Sangue Orientale | Italian ministry material identifies PSO. Broader Arabian and Oriental horse photos do not establish PSO identity, and the institution’s named lead did not clear reuse. |
| Puruca | Embrapa documents the Mini Cavalo Puruca with Marajoara. No asset-level grant was confirmed for a breed-specific photograph. |
| SA Boerperd | The Commons photo Boerperd.jpg is described as Kaapse Boerperd. The SA breed society standards and photographs establish a different registry and do not supply a compatible source photograph. |
| SA Miniature Horse | The association identifies the South African registry. Generic Miniature Horse photographs do not establish registration, and the exact source images lacked a verified grant. |
| Slezsky norik | The Czech breeder gallery names Slezský norik without an explicit reuse grant. Unqualified Noriker images do not demonstrate the Silesian breed. |
| Tes | The Tes horse economic study confirms identity. Generic Mongolian horses and unrelated Openverse results failed verification. The study lead did not establish photo rights. |
| Trotador Español | The ministry and ASTROT identify the Spanish Trotter. Harness racing photos without horse identity, and associated photos without a verified reuse grant, did not qualify. |
| Tsushima | The peer-reviewed Taishu study has exact figures under CC BY-NC-ND. The release did not cover the intended unrestricted, responsive reuse. The official conservation leads did not provide a suitable grant. |
| Vlaamperd | A Flemish Horse lead failed identity. South African Vlaamperd breed pages did not provide an attributable original photograph with verified reuse. |
| Zaniskari Pony | A free derivative titled Grey Zanskari horse is cropped from Horse in the Meadows, whose original caption does not identify the breed. Other Commons filenames lacked a usable source image. |

The coverage register lists the exact sources, rejected candidates and a specific follow-up for each breed. Priority candidates for permission requests include the Coffin Bay Pony Society, the University of the Azores and Embrapa’s Marajó program. The Zaniskari derivative’s title was insufficient because the original photograph names no breed. The Commons Boerperd image names Kaapse Boerperd. The Taishu article’s CC BY-NC-ND terms did not clear the intended use. [Research and follow-up for all 36 breeds](IMAGE_COVERAGE.md#unresolved-photograph-research) · [Individual search evidence](../.qa/phase-06/research-log.json)

## 7. Existing Photograph Improvements

All existing originals, derived image files and historic media records were retained. The initial audit found no confirmed broken direct image that warranted replacement. More compact responsive size hints, a consistent credit presentation and a full-frame option improve presentation. The narrower or archival winners are explicitly documented. CDE Nereo uses a portrait frame, Sarcidano uses the publisher’s panoramic rendition, and the Hebridean asset is a historical reproduction. The trusted low-resolution legacy assets remain available.

## 8. Broken URL Repairs

The current active-image HTTP and MIME audit passed **392 of 392** local and remote references. Brave decoded all 392, with no failed image. No direct image URL required replacement. The HTTP audit recorded 403 for the two historical Pexels photo pages and their license page. Those pages were also found using public web search and document Ferya, Mathias Reding and the Pexels License. The same licensed local files still render. [Ferya photograph](https://www.pexels.com/photo/a-herd-of-horses-running-through-the-water-at-sunset-27903767/) · [Mathias Reding photograph](https://www.pexels.com/photo/purebred-horses-grazing-in-pasture-on-foggy-day-5838238/) · [Pexels License](https://www.pexels.com/license/)

The full check probed 648 total URLs and paths. The Biodiversity Heritage Library original page and the FEI record returned HTTP 403. Jezdci.cz returned HTTP 429. The Hebridean credit links to the checked Commons asset page and preserves the original library URL in the evidence. The Spanish federation registry and photographed event caption identify Nereo. Jezdci.cz also identified Kontana through its publicly indexed article. [Full HTTP audit](../.qa/phase-06/full/IMAGE-AUDIT.md) · [Biodiversity Heritage Library’s digitized plate on Commons](<https://commons.wikimedia.org/wiki/File:The_origin_and_influence_of_the_thoroughbred_horse_(Page_21)_BHL19938655.jpg>) · [Spanish Equestrian Federation](https://rfhe.com/nereo-caballo-del-ano-de-concurso-completo-por-la-wbfsh/) · [Jezdci.cz event report](https://www.jezdci.cz/zpravy/przedswit-kontana-sampionkou-vystavy-kon-2022-v-trencine/)

## 9. Licensing and Attribution

Phase 6 added six CC BY-SA 4.0 photographs, one CC BY-SA 3.0, one CC BY 2.0, one CC BY 3.0 Italy and three public-domain records including the drawing. Across all 214 records, 135 use CC BY-SA variants, 49 use CC BY variants, four use CC0 variants, 23 are labelled public domain or Public Domain Mark, two use the Pexels License, and one uses a Taiwanese government open information notice. The structured audit retains exact labels and versions. [Licensing audit](../.qa/phase-06/licensing-audit.json)

The Pantaneiro original specifies Flávio André/MTur and is marked public domain. The same publisher’s terms permit unrestricted reuse for its marked collection and describe a separate exception for tagged photographs with people. The accepted image depicts horses in wetland. Agenzia Laore is identified as the source of Sarcidano under its Italian CC BY 3.0 legal notice. Original source and license links, creator or institutional credit and notes about rendering or cropping are available in the interface. Uncertain images were held in the research register. [MTur source terms](https://www.flickr.com/people/mturdestinos/) · [Agenzia Laore legal notice](https://www.biodiversitasardegna.it/laore/it/utilita/note-legali/)

## 10. Media Architecture

The verified manifest records stable keys, role, type, original and delivered dimensions, breed slug, identity evidence, date, verification status and the standard media structure. Original images stay with their publishers. The 43 bundled files retain their original storage and WebP renditions. The client chooses allowed HTTPS or bundled paths and browser-supplied rendition sizes. The server applies a narrow verified manifest overlay by breed slug and deduplicates by original asset identity or source. There is no arbitrary remote fetch or external media upload in the application. [Media architecture](MEDIA_ARCHITECTURE.md)

## 11. Shared Photo Component

The existing React component now applies safe source and credit URLs, validates responsive candidates, and supports explicit crop or contain and decorative semantics. Aspect-ratio containers reserve the image area. Critical photos load eagerly with high fetch priority. Supporting photos are lazy-loaded and decoded asynchronously. On failure, a finite candidate sequence skips tried URLs and yields the labelled fallback. Changing the image resets the sequence. Single, multi-photo and empty profiles render in React StrictMode.

## 12. Homepage Photography

The existing hero photo, mobile focal point, featured photographs, misty-meadow editorial image, Horse of the Day and Breed Spotlight were reviewed. The cinematic hero continues to use the licensed local mobile and wide assets. Editorial and closing sections now link their photographer credits. Decorative treatment on the closing photo avoids an unnecessary announcement. Learning cards retain their existing editorial and icon treatments. Main homepage layout, typesetting, content order and GSAP effects were preserved. Mobile CLS remains 0.132 in the comparison run and is attributable mainly to hero text reflow during font loading. [Before and after](../.qa/phase-06/review.png)

## 13. Breed Directory and Profile Photography

All 207 directory cards and profile routes rendered. Cards use the primary photo or the labelled fallback, lazy loading and a keyboard-accessible photo credit disclosure. Native gallery figures keep their original range of zero, one or multiple photographs. The gallery has no separate selected-slide or thumbnail state. Its existing structure scrolls normally and gives each photo a caption with source and rights links. Two additional breeds now provide multi-photo galleries. An archive illustration uses its own labelled section.

## 14. Educational and Comparison Photography

Comparison photos keep the correct breed relationship, including the fallback in a mixed selection. Credit disclosures and larger breed-link targets are available in the table. Existing Anatomy imagery, all six anatomy systems, Behaviour and Care photographs, History images, coat-colour examples and swatches, and Horse Facts were exercised through the existing routes and regression checks. The anatomy diagrams remain educational graphics. Phase 9 can commission rights-cleared coat examples, an age-matched anatomy set and clear documentary sequences for care and behaviour. Each needs its own exact visual identification and attribution.

## 15. Database and Catalog Integration

Bundled preview and Atlas-backed queries return **171 photographed breeds**. The 12 verified records also appear in `GET /api/media` in both modes. The API validates the same primary image for directory, profile and comparison lookup. Existing Atlas photo order wins. Raw Atlas still contains **202 media documents** and all 207 unchanged breed documents. Phase 6 ran zero database writes. There is no required sync or pending authorization. Removing the manifest entries rolls back their additions to responses and credits.

## 16. Image Performance

The table compares single samples at fresh Brave viewports in the local development frontend with Atlas-backed API reads cached across viewports. Actual image requests were observed. Bytes are summed encoded image response bodies. The LCP element is the last observed page-load candidate. CLS is unitless. Browser dimensions, image decode and font readiness were checked. These are local lab samples.

| Viewport | Route | Image requests | Image bytes | LCP (ms) | CLS |
| --- | --- | ---: | ---: | ---: | ---: |
| 390 px | Home | 3 → 3 | 38,806 → 38,806 | 376 → 392 | 0.132 → 0.132 |
| 390 px | Directory | 3 → 3 | 432,972 → 432,972 | 540 → 508 | 0.737 → 0.017 |
| 390 px | Profile | 1 → 1 | 158,686 → 158,686 | 544 → 568 | 0.737 → 0.017 |
| 1440 px | Home | 5 → 5 | 96,982 → 96,982 | 972 → 408 | 0.046 → 0.046 |
| 1440 px | Directory | 8 → 8 | 970,449 → 1,034,109 | 524 → 576 | 0.201 → 0.010 |
| 1440 px | Profile | 1 → 1 | 158,686 → 158,686 | 596 → 580 | 0.343 → 0.010 |

The mobile homepage used `field-close.webp` as its LCP image and the desktop used `field-close-wide.webp`. The profile used the Andalusian WebP. No directory image was the LCP element. The directory and profile met the CLS target after reserving viewport height while route content loads. Home mobile remains above target. The compact slot hints increase the chance of selecting smaller renditions where the source offers them. Measured transfer bytes were steady on five of the six comparisons. The desktop directory sample transferred about 64 KB more with the same request count. Source candidate selection and which lazy images enter the browser’s loading margin can vary between runs. [Baseline metrics](../.qa/phase-06/baseline-metrics.json) · [Final metrics](../.qa/phase-06/final-metrics.json)

A same-machine mobile check used the built frontend, 150 ms added latency, 200 KiB/s download and 80 KiB/s upload. Both eager hero photographs decoded, with homepage image LCP near 1.96 seconds. The constrained profile first reported a text LCP while its eager image also rendered. Wikimedia transport speed and publisher availability can vary. [Constrained network evidence](../.qa/phase-06/constrained-network.json)

## 17. Accessibility

Twelve route and viewport axe scans returned zero findings for the selected WCAG tags after enlarging comparison targets. Representative screenshots show visible gallery link focus, wrapped creator and license links, and forced-colors operation. The fallback carries an accessible name. Decorative photo alt text is empty. New informative photos have descriptions tied to what is visible. Native details make card and table credits reachable by keyboard and touch. Sampled hero text had a minimum contrast ratio of 6.01:1 at 390 px and 8.29:1 at 1440 px. The fallback text measured 5.04:1 at both widths. Reduced motion was exercised in the responsive and navigation checks. A dedicated screen reader was outside the verified environments. [Gallery focus](../.qa/phase-06/final/390-gallery-focus.png) · [Forced colors](../.qa/phase-06/final/390-gallery-forced-colors.png) · [Contrast samples](../.qa/phase-06/contrast.json)

## 18. Responsive and Cross-Browser Verification

Brave tested 320×720, 360×800, 390×844, 430×932, 540×960, 768×1024, 820×1180, 1024×768, 1280×800, 1440×960, 1920×1080, 2560×1440 and 844×390. The 81 measured route states included an injected failure and a new photo matrix. Playwright Firefox and WebKit each covered 12 desktop and mobile states. All eleven new photographs and the historical illustration rendered in Brave with both catalog modes, and in Firefox and WebKit with Atlas-backed data. The test verified natural dimensions and original credit links. It used the final published image requests and cached only live API GET responses. The observed viewports had no page-level image overflow, stretching, broken-image icons or application console issues. Physical Safari and mobile devices were not exercised.

## 19. Files Created

| Path | Purpose |
| --- | --- |
| `shared/data/verified-media.json` | Verified photos, archive drawing and research metadata |
| `scripts/media-coverage.mjs` | Catalog coverage and optional audit intersection |
| `docs/MEDIA_ARCHITECTURE.md` | Media structure, delivery, API overlay and commands |
| `docs/PHOTOGRAPHY_GUIDELINES.md` | Identity, photography and licensing standards |
| `docs/IMAGE_COVERAGE.md` | Recovery counts, exact unresolved breeds and leads |
| `docs/PHASE_06_REPORT.md` | Completion record |
| `.qa/phase-06/acquire.mjs`, `discovery.mjs` | Candidate source acquisition and discovery |
| `.qa/phase-06/api.mjs`, `preserve.mjs` | Endpoint, security and content-preservation assertions |
| `.qa/phase-06/visual.mjs`, `render-media.mjs`, `constrained.mjs` | Browser matrix, new photos, credit links and constrained network |
| `.qa/phase-06/evidence.mjs`, `contact.mjs`, `contrast.mjs` | Audit summaries, contact sheets and measured contrast |

The linked inventory records exact paths for the remaining evidence generated under `.qa/phase-06`, including individual screenshots, JSON results and locally retained QA candidate renditions. [QA file inventory](../.qa/phase-06/files.txt)

## 20. Files Modified

| Path | Phase 6 change |
| --- | --- |
| `README.md`, `package.json` | Media guides and audit, decode and coverage commands |
| `shared/index.js`, `shared/photos.js` | Associate verified media, deduplicate and sanitize delivery candidates |
| `server/src/services/catalog.js` | Narrow Atlas response overlay and historical illustration handling |
| `client/src/components/ui/Photo.jsx` | Responsive slots, accessible credits and finite recovery |
| `client/src/components/breeds/BreedCard.jsx`, `BreedGallery.jsx`, `BreedHeader.jsx` | Photo sizing and credit treatment |
| `client/src/components/compare/ComparisonTable.jsx` | Photos, credits and accessible title targets |
| `client/src/components/home/ClosingCallout.jsx`, `EditorialFeature.jsx` | Homepage photo credit links |
| `client/src/pages/Breed.jsx` | Historical archive rendering and safe SEO image selection |
| `client/src/styles/components/status.css`, `ui.css` | Stable loading height and photo fit handling |
| `client/src/styles/pages/breed-profile.css`, `compare.css`, `home-sections.css` | Gallery, credits and comparison links |
| `scripts/api.test.mjs` | Integration and duplicate, URL and fallback regressions |
| `scripts/audit-all-images.mjs`, `check-image-decode.mjs` | Scoped audit, deduplicated decode and isolated output directories |

## 21. Files Deleted

None. The preservation check covers existing image, audit and research files.

## 22. Dependency Changes

No runtime or development dependency version changed. The npm lockfile matches its baseline fingerprint and `npm audit` found zero vulnerabilities. QA used the existing Playwright Core 1.65.1, installed browser engines, Brave and a pre-existing temporary axe-core 4.14.1 distribution. No dependency was added to run the gallery or delivery layer.

## 23. Visual Evidence

Baseline and final evidence cover desktop and mobile home, directory, profiles, comparison, education and credits. Review also captured all nine newly photographed profiles, the Moravian mobile gallery, an illustration, fallback from a permanently failed source and forced-colors focus. The reviewed contact sheets show representative originals and preserve the fallback. The loading shift and target-size defects were corrected and recaptured. [Baseline screenshots](../.qa/phase-06/baseline/) · [Final screenshots](../.qa/phase-06/final/) · [Baseline contact sheet](../.qa/phase-06/baseline-review.png) · [Final contact sheet](../.qa/phase-06/final-review.png) · [Before-and-after sheet](../.qa/phase-06/review.png) · [New photographs](../.qa/phase-06/new-breed-photographs.png)

## 24. Testing Results

| Check | Result |
| --- | --- |
| `npm run check`, `npm run lint`, `npm test` | PASS · 18 tests |
| `npm run build` and local build preview | PASS |
| `npm audit` | PASS · zero vulnerabilities |
| `npm run dev` on alternate ports | PASS · Vite and the Atlas API |
| `npm run start:preview`, Vite with the preview proxy | PASS · bundled mode |
| `npm start` with production configuration | PASS · local production-mode Atlas API |
| `node .qa/phase-03-verification.mjs` before changes | PASS · historical baseline |
| `node .qa/phase-06/api.mjs` | PASS · 14 endpoints in each of three configurations, six models and both delivery modes |
| `npm run test:navigation` | PASS · keyboard, mobile, Learn menu and recovery |
| `npm run test:browser` | PASS · page templates, search, filters, sorts, pagination, comparison, education, credits and console |
| `npm run test:browser -- --all-breeds` | PASS · 207 profiles and 207 directory cards. An initial sweep timed out while the manifest was changing and the clean rerun passed. |
| `npm run media:audit -- --images-only --output-dir .qa/phase-06/final` | PASS · no unavailable images or invalid metadata, three supporting 403 warnings |
| `npm run media:decode -- --local --output-dir .qa/phase-06` | PASS · 392 images decoded, zero failed |
| `npm run media:coverage -- --audit .qa/phase-06/final/image-audit.json` | PASS · 171 audited profiles with photos |
| `node .qa/phase-06/visual.mjs final` | PASS · 81 route states, 12 axe scans, zero application warnings or errors |
| `node .qa/phase-06/visual.mjs browser firefox` and `browser webkit` | PASS · 12 states per engine |
| `node .qa/phase-06/render-media.mjs chromium`, `webkit` and `firefox` | PASS · 24 Brave results across both modes, 12 WebKit and 12 Firefox. An initial Firefox worker crashed while inspecting credits. The final direct DOM check passed for all records. |
| `node .qa/phase-06/constrained.mjs` | PASS · both priority photos render under constrained throughput |
| `node .qa/phase-06/contrast.mjs` | PASS · sampled overlay and fallback labels at 390 px and 1440 px |
| `npm run media:audit -- --output-dir .qa/phase-06/full` | PASS · 648 references checked, 392 images available, six supporting link warnings |
| `node .qa/phase-06/preserve.mjs final` | PASS · 537 historical files and 207 non-media breed fingerprints |
| Screen reader, native Safari and field performance | NOT TESTED |

The full catalog sweep uses the existing design that aborts Wikimedia requests during profile navigation and checks route and fallback behavior. Independent decode and rendering checks used actual remote images. The visual failure injection produced only its expected browser resource errors. No rate-limit settings or public route assertions were changed.

## 25. Security and Data Preservation

The private environment and public configuration examples, prior licensed images and source records, the lockfile, historical docs and QA evidence matched their SHA-256 fingerprints. The public Vite allowlist still contains only `VITE_API_URL` and `VITE_SITE_URL`. Private values were checked against the built frontend without printing them. Production config validation, CORS, Helmet and rate limiting remained active. A synthetic public build generated 217 sitemap entries. URLs with credentials or unsafe protocols were rejected. Atlas was queried read-only. Its 207 breed documents match the established SHA-256 reference and all six unique indexes passed. Raw Atlas media remains 202 documents. [Preservation record](../.qa/phase-06/preservation.json)

## 26. Final Image Coverage Statistics

| Metric | Baseline | Final |
| --- | ---: | ---: |
| Unique breed profiles | 207 | 207 |
| Profiles with verified photographs | 162 | 171 |
| Unresolved profiles | 45 | 36 |
| Breed photograph coverage | 78.26% | 82.61% |
| Media records | 202 | 214 |
| Photograph records including editorial | 202 | 213 |
| Breed photograph associations | 192 | 203 |
| Distinct photographed breeds added | 0 | 9 |
| Multi-photo breed galleries | 19 | 21 |
| Additional gallery photographs beyond primary | 30 | 32 |
| Photos in multi-photo galleries including primary | 49 | 53 |
| Historical illustrations | 0 | 1 |
| Bundled image files | 43 | 43 |
| Unique remote image URLs including renditions | 327 | 349 |
| Unresolved direct image URLs | 0 | 0 |
| Historical supporting URLs returning HTTP 403 | 3 | 3 |
| Bundled preview photographed profiles | 162 | 171 |
| Atlas-backed photographed profiles | 162 | 171 |

## 27. Remaining Issues and Blockers

Thirty-six photo searches ended with missing, insufficiently identified or uncleared original assets. The remaining work is rights-holder permission and exact breed confirmation. Twelve prior low-resolution photos and rare archival material are quality exceptions. The homepage mobile CLS target remains open. External hosts can rename, throttle or remove images. Three Pexels URLs and three supplemental evidence URLs retain automated access warnings. No persistent database synchronization is required. Phase 6 chose a response overlay, reused the original imagery where the audit found no replacement need, and retained the existing static gallery. Dedicated screen-reader and physical-device verification remain unavailable. Historic Cloudinary credential review stays with the account owner.

## 28. Updated Startup and Media Commands

```powershell
npm ci
npm run dev
npm run start:preview
npm run dev -w @equira/client
npm run build
# In a separate shell with the required server configuration
$env:NODE_ENV='production'
npm start
npm run media:audit -- --images-only --output-dir .qa/media-review
npm run media:decode -- --local --output-dir .qa/media-review
npm run media:coverage -- --audit .qa/media-review/image-audit.json
```

The Vite command serves the preview frontend from another terminal. Match `PORT` across the API and frontend when overriding it. The decode check uses the running frontend origin. No sync command is necessary for Phase 6.

## 29. Phase 7 Handoff

Phase 7 can begin safely. The directory stays a URL-driven React route with `BreedSearch`, `BreedFilters`, `BreedResults`, `BreedCard` and `BreedPagination`. API-backed exact and alias search, origin, type, coat and height filters, ascending or descending names, and 12-item pagination are intact. Comparison receives distinct slugs through the existing shareable URL. Each card obtains its primary image and credits from the same photo record used on the profile. The current 171 verified profiles and 36 labelled fallbacks are safe to build on.

At narrow widths, the search and filter stack occupies much of the first viewport. Phase 7 can consider a compact filter disclosure, clearer active filters and count placement, card spacing around the optional credits and direct navigation to comparison. Preserve keyboard focus, URL state and the working 207 catalog destinations. Measure card byte budgets as new compact renditions become available from authorized publishers. Keep the current fallback when an image lacks evidence. No Phase 7 changes were made.
