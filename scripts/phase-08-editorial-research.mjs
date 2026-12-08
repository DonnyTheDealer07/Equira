import nationalRecords from '../shared/data/national-records.json' with { type: 'json' }

const checkedOn = '2026-12-08'
const cite = (publisher, title, url) => ({ publisher, title, url, accessedOn: checkedOn })
const fao = slug => ({
  ...nationalRecords[slug].source, publisher: 'FAO DAD-IS', accessedOn: checkedOn,
})
const entry = (id, field, title, text, sources, extra = {}) => ({
  id: 'p8-' + id, field, title, text, sources, checkedOn, status: 'documented', ...extra,
})
const links = (...pairs) => ({ related: pairs.map(([slug, reason]) => ({ slug, reason })) })
const date = (year, text) => ({ year, text })

const arabian = cite('Arabian Horse Association', 'Arabian horse conformation, USEF AR104', 'https://www.arabianhorses.org/export/content.export/judges-stewards/js-docs/JS_NB_Conformation.pdf')
const friesian = cite('Koninklijk Friesch Paarden-Stamboek', 'KFPS breeding programme', 'https://kfps.nl/fokprogramma/')
const hanover = cite('Hannoveraner Verband', 'Hanoverian breeding programmes', 'https://www.hannoveraner.com/en/pferdezucht/breeding-programs/')
const foxHistory = cite('Missouri Fox Trotting Horse Breed Association', 'History of the breed', 'https://mfthba.com/the-breed/history-of-the-breed/')
const foxStandard = cite('Missouri Fox Trotting Horse Breed Association', 'Principles of the breed, December 2024', 'https://mfthba.com/EU_Breeding_Principles/')
const blm = cite('US Bureau of Land Management', '2026 estimated wild horse and burro populations', 'https://www.blm.gov/sites/default/files/docs/2026-03/2026-Wild-Horse-and-Burro-Population-Estimates.pdf')
const oldenburg = cite('Oldenburger Pferdezuchtverband', 'Oldenburg breeding history', 'https://oldenburger-pferde.com/en/about-us/history')
const oldenburgStandard = cite('Oldenburger Pferdezuchtverband', 'Breeding programme for the Oldenburg horse', 'https://oldenburger-pferde.com/upload/organisation/Zuchtprogramm_OL.pdf')
const welshHistory = cite('Welsh Pony and Cob Society', 'History of the Welsh Pony and Cob Society', 'https://www.wpcs.uk.com/history')
const welshUK = cite('Welsh Pony and Cob Society', 'The Welsh breed descriptions', 'https://www.wpcs.uk.com/the-welsh-breed-descriptions')
const welshUS = cite('Welsh Pony and Cob Society of America', 'About our breed', 'https://wpcsa.org/start/about-our-breed/')
const saStudy = cite('South African Journal of Animal Science', 'Performance trait analysis and genetic diversity of the SA Boerperd', 'https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S0375-15892020000100011')
const saPopulation = cite('SA Stud Book', 'SA Boerperd population report, 2018', 'https://www.saboerperd.com/wp-content/uploads/2024/01/SA-Boerperd-Population-Report-2018.pdf')
const capeHistory = cite('Animal Genetic Resources Information', 'H. C. Marais, Four Southern African horse breeds', 'https://www.cambridge.org/core/journals/animal-genetic-resources-resources-genetiques-animales-recursos-geneticos-animales/article/abs/four-southern-african-horse-breeds/FE562A8A7B0782AEF1B31753EF7B64D9')
const retuertas = cite('Spanish Ministry of Agriculture, Fisheries and Food', 'Caballo de las Retuertas breed profile', 'https://www.mapa.gob.es/en/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/caballo-de-las-retuertas')
const donana = cite('Doñana Biological Station, CSIC', 'Conservation work with Caballo de las Retuertas', 'https://www.ebd.csic.es/divulgacion/noticias/la-icts-donana-trabaja-con-el-caballo-de-las-retuertas-en-donana-para')
const ventasso = cite('CREA and Regione Emilia-Romagna', 'Cavallo del Ventasso in the national biodiversity registry', 'https://rica.crea.gov.it/APP/anb/risorsa-IT08tx00097960163')
const indian = cite('Journal of Animal Breeding and Genetics', 'Genetic relationships of five Indian horse breeds using microsatellite markers', 'https://pubmed.ncbi.nlm.nih.gov/22444405/')
const mongol = cite('Journal of Animal Science and Technology', 'Analysis of genetic diversity and structure of Mongolian horse using microsatellite markers', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9890337/')
const mongol2024 = cite('Mongolian Journal of Agricultural Sciences', 'Genetic diversity study of Mongolian horse breeds and lines', 'https://mongoliajol.info/index.php/MJAS/article/download/1092/3873')
const feif = cite('International Federation of Icelandic Horse Associations', 'The Icelandic horse', 'https://www.feif.org/the-icelandic-horse/')
const thoroughbred = cite('The Jockey Club', 'Principal rules and requirements of The American Stud Book, section V', 'https://www.registry.jockeyclub.com/RegistryIncludes/pdfs/rule_book.pdf')
const pre = cite('ANCCE', 'PRE Stud Book', 'https://www.ancce.es/en/content/pre-zuchtbuch')
const preSelection = cite('ANCCE', 'Purebred Spanish Horse breeding programme', 'https://www.ancce.es/en/breeding-program/introduction')
const ausPony = cite('Australian Pony Stud Book Society', 'The studbook and its breeds', 'https://apsb.asn.au/breeds/')
const italianBreeds = cite('Italian Ministry of Agriculture, Food Sovereignty and Forests', 'Equine populations in the national animal biodiversity programme', 'https://www.masaf.gov.it/flex/cm/pages/ServeAttachment.php/L/IT/D/1%252F6%252F6%252FD.3ae6787160317f845e70/P/BLOB%3AID%3D11903/E/pdf?mode=download#page=77')
const registryIndia = cite('ICAR National Bureau of Animal Genetic Resources', 'Registered horse and pony breeds of India', 'https://nbagr.res.in/horse-pony-donkey/')
const indiaGazette = cite('Government of India', 'Gazette notification listing registered breeds', 'https://egazette.gov.in/WriteReadData/2024/259302.pdf#page=2')
const terceiraHeritage = cite('Portuguese national inventory of intangible cultural heritage', 'Pónei da Terceira', 'https://matrizpci.patrimoniocultural.gov.pt/InventarioNacional/DetalheFicha/597?dirPesq=3')

export const editorialResearch = {
  bhimthadi: [
    entry('bhimthadi-register', 'identity', 'Recognition in Maharashtra',
      'India’s official register lists the Bhimthadi as a horse breed associated with Maharashtra. The 2024 Gazette lists it under the Bhimthadi name with registration number INDIA_HORSE_1100_BHIMTHADI_07008.', [registryIndia, indiaGazette],
      { auditFields: ['officialName', 'country', 'region', 'classification'] }),
  ],
  'ponei-da-terceira': [
    entry('terceira-working-heritage', 'history', 'Work on Terceira',
      'Portugal’s cultural heritage inventory records the pony’s place in day-to-day work on Terceira. It describes a small animal with the proportions of a horse.', [terceiraHeritage],
      { auditFields: ['region', 'history', 'characteristics'] }),
  ],
  andalusian: [
    entry('pre-registration', 'identity', 'Registration of the Purebred Spanish Horse',
      'ANCCE records the Pura Raza Española in the PRE studbook. The organization issues identity documents through its main office in Seville and collaborating associations abroad.', [pre], { auditFields: ['officialName', 'alternativeNames'] }),
    entry('pre-selection', 'performance', 'Dressage traits in the breeding programme',
      'The breed programme uses performance tests and breeding assessments for dressage aptitude and conformation relevant to dressage.', [preSelection]),
  ],
  'icelandic-horse': [
    entry('feif-gaits', 'performance', 'How FEIF evaluates gait',
      'FEIF judges the rhythm and freedom of each gait. Its descriptions distinguish tölt and pace from walk, trot and canter, and its breeding standard accommodates both four- and five-gaited horses.', [feif]),
  ],
  thoroughbred: [
    entry('american-stud-book', 'breeding', 'Registration in The American Stud Book',
      'The Jockey Club requires parentage verification and a pedigree tracing through recognized Thoroughbred studbooks. Its eligibility rules also specify live mating for registered foals.', [thoroughbred], { auditFields: ['officialName'] }),
  ],
  'australian-pony': [
    entry('australian-pony-studbook', 'identity', 'The Australian Pony register',
      'The Australian Pony Stud Book Society was established in 1931. The Australian Pony and Australian Riding Pony have distinct entries in its register system.', [ausPony], { auditFields: ['officialName'] }),
  ],
  'anglo-arabe': [
    entry('anglo-arabe-foundation', 'history', 'Arabian and Thoroughbred ancestry',
      'France’s national report traces the Anglo-Arabe to Arabian and Thoroughbred stock and associates it with Limousin, Aquitaine and the southern Pyrenees.', [fao('anglo-arabe')],
      { ...links(['arabian', 'One of the two foundation breeds named in the French record.'], ['thoroughbred', 'One of the two foundation breeds named in the French record.']), auditFields: ['history', 'development', 'region'] }),
  ],
  baixadeiro: [
    entry('baixadeiro-maranhao', 'history', 'The Maranhão population',
      'Brazil’s national record places the Baixadeiro in Maranhão in the northeast of the country and attributes its ancestry to Iberian Peninsula horses.', [fao('baixadeiro')], { auditFields: ['history', 'development', 'region'] }),
    entry('baixadeiro-colours', 'coat', 'Colours in the Brazilian record',
      'The national report lists chestnut and describes both dappled and rose-grey coats in the population.', [fao('baixadeiro')]),
  ],
  'cavallo-pentro': [
    entry('pentro-phenotyping', 'breeding', 'National characterization work',
      'Italy’s agriculture ministry names the Cavallo Pentro among the breeds covered by ANAREAI’s characterization project. The programme records traits in local equine populations to support breeding and conservation work.', [italianBreeds], { auditFields: ['officialName'] }),
  ],
  chummarti: [
    entry('chummarti-spiti', 'conformation', 'Himachal Pradesh and the Spiti comparison',
      'The Indian national report places Chummarti in Himachal Pradesh. It describes a lighter horse whose appearance resembles the Spiti.', [fao('chummarti')],
      { ...links(['spiti-pony', 'The Indian national report compares the Chummarti’s build with the Spiti.']), auditFields: ['characteristics', 'region'] }),
  ],
  'cavallo-siciliano': [
    entry('siciliano-morphology', 'coat', 'Colours recorded in Sicily',
      'Italy’s national file identifies Sicily as the breed’s region and records bay, brown, black and grey coats.', [fao('cavallo-siciliano')], { auditFields: ['region', 'coatColours'] }),
  ],
  auxois: [
    entry('auxois-colours', 'coat', 'The colour profile in France',
      'France’s national description lists bay and roan as its usual colours, with dun or chestnut also reported. The record places the Auxois breeding area in Burgundy.', [fao('auxois')], { auditFields: ['coatColours', 'region'] }),
  ],
  landais: [
    entry('landais-coats', 'coat', 'French register colour description',
      'France’s record lists bay, black, brown and chestnut. Its morphology entry reports exclusion of grey and the piebald and skewbald patterns.', [fao('landais')]),
  ],
  dosanko: [
    entry('dosanko-hokkaido', 'identity', 'Distribution on Hokkaido',
      'Japan’s national description places the Dosanko chiefly along Hokkaido’s Pacific coast and identifies it as a Japanese native horse population.', [fao('dosanko')], { auditFields: ['region', 'classification'] }),
  ],
  miyako: [
    entry('miyako-islands', 'identity', 'The Okinawa island population',
      'Japan’s report places the native Miyako population on Miyako Island in Okinawa Prefecture, in the Ryukyu island chain.', [fao('miyako')], { auditFields: ['region', 'classification'] }),
  ],
  noma: [
    entry('noma-size-region', 'conformation', 'The small Shikoku horse',
      'Japan’s national report describes the Noma as the smallest of its native horse populations and places it in Ehime Prefecture on Shikoku.', [fao('noma')], { auditFields: ['characteristics', 'region'] }),
  ],
  yonaguni: [
    entry('yonaguni-distribution', 'identity', 'The Yonaguni island population',
      'Japan’s national account names Yonaguni Island in Okinawa Prefecture as the home of this indigenous horse.', [fao('yonaguni')], { auditFields: ['region', 'classification'] }),
  ],
  'tokara-pony': [
    entry('tokara-colours', 'coat', 'Coat and distribution in the Japanese report',
      'The Japanese return describes a usually dark-brown coat with a darker mane and tail and associates the population with the Tokara Islands in Kagoshima.', [fao('tokara-pony')], { auditFields: ['coatColours', 'region'] }),
  ],
  pantaneiro: [
    entry('pantaneiro-wetland', 'history', 'Breeding in the Pantanal',
      'Brazil’s national account places the Pantaneiro in the Pantanal and describes Iberian ancestry with Arabian and Argentine Criollo contributions.', [fao('pantaneiro')],
      { ...links(['criollo', 'Brazil’s national description lists Argentine Criollo ancestry.']), auditFields: ['history', 'development', 'region'] }),
  ],
  'lac-la-croix-indian-pony': [
    entry('lac-la-croix-colours', 'coat', 'Dun varieties in the Canadian record',
      'Canada’s report describes several dun forms, including bay dun, red dun and grulla, among the most frequently recorded coats. It also describes other solid colours within the record’s scope.', [fao('lac-la-croix-indian-pony')]),
  ],
  arabian: [
    entry('aha-judging', 'conformation', 'How the Arabian head is judged',
      'The USEF conformation text reproduced by the association allows a straight profile and prefers a slight concavity below the eyes. It calls for a short muzzle with large nostrils and for widely set eyes.', [arabian]),
  ],
  friesian: [
    entry('kfps-assessment', 'temperament', 'Trainability in the breeding programme',
      'The KFPS programme evaluates willingness to work during aptitude testing. Assessors consider how readily the horse performs requested work and how it persists as the work continues.', [friesian], { auditFields: ['trainability'] }),
  ],
  hanoverian: [
    entry('hanover-uses', 'uses', 'Discipline-specific selection',
      'The Hannoveraner Verband runs distinct selection programmes for dressage, show jumping and eventing. Its overall breeding goal is a horse suited to riding, with specialist selection for particular sports.', [hanover]),
  ],
  'missouri-fox-trotter': [
    entry('fox-ozarks', 'history', 'An Ozark riding horse',
      'The breed association traces the Fox Trotter to horses brought to the Ozarks by settlers. It records later contributions from American Saddlebred, Tennessee Walking Horse and Standardbred lines.', [foxHistory],
      links(['american-saddlebred', 'The Fox Trotter association records Saddlebred influence.'], ['tennessee-walking-horse', 'Walking Horse lines contributed during the breed’s development.'], ['standardbred', 'The breed association documents later Standardbred influence.'])),
    entry('fox-standard', 'conformation', 'The gait described by the studbook',
      'The breeding principles describe a medium-sized horse and a four-beat fox trot. The gait breaks up the timing of the diagonal pairs, and the studbook calls for a natural rhythm and economical movement.', [foxStandard]),
  ],
  mustang: [
    entry('blm-2026-scope', 'conservation', 'How the BLM counts horses',
      'For 1 March 2026 the Bureau of Land Management estimated 61,523 free-roaming horses in its reporting area across ten western states. Its separate burro estimate is excluded here. The total describes horses in the managed area at that date.', [blm], { auditFields: ['population'] }),
  ],
  oldenburg: [
    entry('oldenburg-history', 'history', 'From regional carriage horses to a formal registry',
      'The Oldenburg Verband traces early breeding to the seventeenth-century court of Count Anton Günther. The horses served in harness, riding and schooling. Associations subsequently coordinated stallion licensing and pedigree records.', [oldenburg], {
        ...links(['cleveland-bay-horse', 'The Verband names Cleveland Bay stallions among the historical contributors.'], ['andalusian', 'The Verband names Andalusians among the horses used in early breeding.']),
        milestones: [date(1820, 'The grand duchy held its first stallion licensing.'), date(1891, 'Eduard Lübben published the first Oldenburg mare register.'),
          date(1897, 'A horse breeding law led to separate North and South Oldenburg associations.')],
      }),
    entry('oldenburg-standard', 'conformation', 'Modern breeding goal',
      'The modern programme describes a riding and sport horse. Its selection criteria address correct limbs, a functional frame and the quality of basic gaits and jumping.', [oldenburgStandard]),
  ],
  'welsh-pony': [
    entry('welsh-studbook', 'history', 'The Welsh studbook',
      'The society formed in 1901 to establish and maintain breed records. Section B developed around riding-pony type, while the Welsh Mountain Pony, Pony of Cob Type and Welsh Cob occupy separate sections.', [welshHistory, welshUK]),
    entry('welsh-b-limits', 'height', 'Section B height rules by registry',
      'The British society sets a Section B maximum of 13.2 hands. The US society uses a 14.2-hand threshold. These limits apply in their own registries.', [welshUK, welshUS], { status: 'conflicting' }),
  ],
  'sa-boerperd': [
    entry('boerperd-register', 'history', 'From breed society to closed studbook',
      'The breed society was founded at Memel. The present studbook gives breeders a way to track the lines behind horses used for both riding and showing.', [saPopulation, saStudy], {
        milestones: [date(1973, 'The Boerperd Society of South Africa was established in Memel.'), date(1998, 'The SA Boerperd studbook closed to outside bloodlines.')],
      }),
    entry('boerperd-gaits', 'performance', 'Five-gaited show classes',
      'The five-gaited classes include the rack and slow gait alongside walk, trot and canter. A breed study also documents participation in show jumping and eventing.', [saStudy], { auditFields: ['commonUses', 'disciplines'] }),
    entry('cape-horse-links', 'history', 'The Cape Horse connection',
      'Marais treats the SA Boerperd, Cape Boerperd and Nooitgedacht as distinct breeds with historical links to the Cape Horse. The account describes different breeding histories for the three populations.', [capeHistory],
      links(['kaapse-boerperd', 'A distinct South African registry with Cape Horse ancestry.'], ['nooitgedachter', 'Another South African breed with historical links to the Cape Horse.'])),
  ],
  'caballo-de-las-retuertas': [
    entry('retuertas-donana', 'history', 'The Doñana reserve population',
      'Spain’s agriculture ministry traces the present reserve population to a small founding group released in the 1970s. The Retuertas and the Marismeña share geographic origins in Doñana, where the Retuertas population became isolated within the scientific reserves.', [retuertas],
      links(['marismena', 'Spain’s breed catalogue describes shared origins in Doñana.'])),
    entry('retuertas-monitoring', 'conservation', 'Field monitoring in Doñana',
      'The Doñana Biological Station documents fieldwork to identify horses, follow the herd and collect health and demographic observations for its conservation programme.', [donana]),
  ],
  'cavallo-del-ventasso': [
    entry('ventasso-heritage', 'history', 'The Mount Ventasso breeding area',
      'Italy’s biodiversity registry places the breed around Mount Ventasso in Reggio Emilia. It documents the use of Thoroughbred and Lipizzaner stallions in twentieth-century breeding and records the establishment of a local breeders’ association in 2003.', [ventasso],
      links(['thoroughbred', 'English Thoroughbred stallions contributed to the recorded breeding history.'], ['lipizzaner', 'The national registry names a Lipizzaner stallion among the contributors.'])),
  ],
  'bhotia-pony': [
    entry('bhutia-study', 'conformation', 'The Himalayan comparison',
      'India’s national file places this population in Sikkim and Darjeeling and describes a narrower build than the Tibetan pony. A separate genetic survey included the Bhutia alongside four other Indian breeds.', [fao('bhotia-pony'), indian], { auditFields: ['characteristics', 'region'] }),
  ],
  'spiti-pony': [
    entry('spiti-study', 'history', 'Spiti and Zaniskari in a genetic survey',
      'Spiti and Zaniskari were the nearest pair in an Indian microsatellite study comparing five breeds. That result reflects the samples and markers in that study.', [indian],
      links(['zaniskari-pony', 'The closest pair in a five-breed microsatellite comparison.'])),
  ],
  'zaniskari-pony': [
    entry('zaniskari-ladakh', 'identity', 'A Ladakh pony in national and research records',
      'India’s DAD-IS record associates the breed with Leh in Ladakh. It appears as Zanskari in the microsatellite study, where the Spiti was its closest sampled breed.', [fao('zaniskari-pony'), indian],
      { ...links(['spiti-pony', 'The closest pair in a five-breed microsatellite comparison.']), auditFields: ['region', 'alternativeNames'] }),
  ],
  darkhad: [
    entry('darkhad-mountains', 'care', 'Pasture in the northern mountains',
      'A Mongolian study associates Darkhad horses with cold taiga and high mountain pasture. It describes adaptation to that landscape as part of the population’s history.', [mongol], { auditFields: ['environment'] }),
  ],
  galshar: [
    entry('galshar-steppe', 'conformation', 'Racing type in the eastern steppe',
      'The Mongolian report describes a relatively narrow body and associates the Galshar with eastern steppe racing. Khentii is recorded as its home province.', [fao('galshar')], { auditFields: ['characteristics', 'region', 'disciplines'] }),
    entry('galshar-ondorshil', 'history', 'A comparison with Ondorshil horses',
      'A Mongolian marker analysis found similarities between Galshar and the line it calls Undurshil. The result relates to the populations sampled in that study.', [mongol2024],
      links(['ondorshil', 'The authors report similarities between the Galshar and Undurshil samples.'])),
  ],
  ondorshil: [
    entry('ondorshil-line', 'identity', 'The Undurshil line in research',
      'A Mongolian comparison published in 2024 includes this line under the spelling Undurshil and reports similarities with Galshar in the samples analysed.', [mongol2024],
      { ...links(['galshar', 'A Mongolian comparison reported genetic similarities between the samples.']), auditFields: ['alternativeNames'] }),
  ],
  tes: [
    entry('tes-mongol', 'history', 'Tes in Mongolian horse research',
      'The 2024 study distinguishes Tes as a breed and reports marker similarities with Mongol horses. The study concerns the sampled populations.', [mongol2024],
      links(['mongol-aduu', 'The published marker comparison reports similarity between Mongol and Tes samples.'])),
  ],
  'mongol-aduu': [
    entry('mongol-tes', 'history', 'A comparison with Tes horses',
      'A study of Mongolian breeds and lines compared coat-colour genes and microsatellite markers. It found similarities between the Mongol and Tes groups in those samples.', [mongol2024],
      links(['tes', 'The published marker comparison reports similarity between Mongol and Tes samples.'])),
  ],
  myngad: [
    entry('myngad-line', 'identity', 'The Myangad lineage',
      'A 2023 paper discusses Myangad as one of seven recognized Mongolian breeds or lineages. The authors sampled five other populations in their marker analysis.', [mongol], { auditFields: ['alternativeNames', 'classification'] }),
  ],
  campeiro: [
    entry('campeiro-highlands', 'history', 'A saddle horse of the southern highlands',
      'Brazil’s national record associates Campeiro with the uplands of Rio Grande do Sul and Santa Catarina in the araucaria forest region. It traces ancestry to Iberian horses and notes later Thoroughbred and Arabian contributions.', [fao('campeiro')], { auditFields: ['history', 'development', 'region'] }),
    entry('campeiro-cattle', 'uses', 'Cattle work on horseback',
      'The Brazilian report describes the Campeiro as a saddle horse used for riding and for gathering and moving cattle.', [fao('campeiro')], { auditFields: ['commonUses'] }),
  ],
  marajoara: [
    entry('marajoara-island', 'history', 'Marajó Island',
      'Brazil’s report identifies Marajó, at the mouth of the Amazon, as the population’s home. It proposes Iberian ancestry, including possible Lusitano influence, and records use as a working horse in the island’s landscape.', [fao('marajoara')],
      { ...links(['puruca', 'Brazil’s national record identifies Marajoara ancestry for Puruca.']), auditFields: ['region', 'history', 'development', 'commonUses'] }),
    entry('marajoara-build', 'conformation', 'The Brazilian morphology description',
      'The Brazilian national record describes a medium-sized, proportionate horse with visible muscle definition.', [fao('marajoara')]),
  ],
  puruca: [
    entry('puruca-island', 'history', 'A smaller equine of Marajó',
      'The Brazilian record places the Puruca on Marajó and attributes its development to Shetland and Marajoara horses. It describes a small, muscular working animal used around the island’s fields.', [fao('puruca')],
      { ...links(['marajoara', 'Marajoara is recorded as a founding contributor.'], ['shetland-pony', 'The national record identifies Shetland ancestry.']), auditFields: ['region', 'history', 'development', 'characteristics', 'commonUses'] }),
  ],
  'piquira-ponei': [
    entry('piquira-riding', 'uses', 'A small riding pony',
      'Brazil’s report lists riding and riding sport, including use by children. It characterizes the Piquira as a small gaited horse.', [fao('piquira-ponei')], { auditFields: ['commonUses', 'disciplines', 'characteristics'] }),
  ],
  castillonnais: [
    entry('castillonnais-ariege', 'history', 'Breeding in Ariège',
      'The French report locates breeding in mountain areas of Ariège and the former Midi-Pyrénées region. It describes local stock with contributions attributed to Iberian or Arabian horses.', [fao('castillonnais')], { auditFields: ['region', 'history', 'development'] }),
    entry('castillonnais-pattern', 'coat', 'Pangaré markings',
      'The French report describes black pangaré and dark bay, with lighter shading around the muzzle and flanks.', [fao('castillonnais')], { auditFields: ['coatColours', 'markings'] }),
  ],
  'ceskomoravsky-belgicky-kun': [
    entry('bohemian-belgian', 'history', 'Local mares and Belgian stallions',
      'Czechia’s account traces the breed to locally bred mares and imported Belgian and Walloon stallions, with the main period of Belgian imports extending from roughly 1880 to 1930.', [fao('ceskomoravsky-belgicky-kun')],
      links(['belgian-draft', 'Czechia’s national record describes the contribution of imported Belgian stallions.'])),
  ],
  'slezsky-norik': [
    entry('slezsky-region', 'identity', 'A Czech breeding area',
      'Czechia’s national file places the population in northern Moravia and the Orlické Mountains. Its classification describes the Czech population as locally adapted.', [fao('slezsky-norik')], { auditFields: ['region', 'classification'] }),
  ],
  vlaamperd: [
    entry('vlaamperd-foundation', 'history', 'The harness foundation',
      'South Africa’s national record describes a base of imported Dutch Friesian draught horses, with contributions from Cape Harness horses, Hackneys and Thoroughbreds.', [fao('vlaamperd')],
      links(['hackney', 'Hackney ancestry appears in South Africa’s description of Vlaamperd development.'], ['thoroughbred', 'South Africa’s national file lists Thoroughbred influence.'])),
    entry('vlaamperd-coat', 'coat', 'Coat described in the national file',
      'The South African morphology record reports a black coat.', [fao('vlaamperd')]),
  ],
}
