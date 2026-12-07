const checkedOn = '2026-11-22'
const cite = (title, url) => ({ title, url })
const finding = (field, id, title, text, ...sources) => ({ field, id, title, text, sources, checkedOn, status: 'documented' })
const range = (id, dimension, unit, min, max, source, scope, basis = 'standard', method) =>
  ({ id, dimension, unit, min, max, source, scope, basis, ...(method && { method }), kind: 'range', checkedOn })
const point = (id, dimension, unit, value, source, scope, kind, basis, extra) =>
  ({ id, dimension, unit, value, source, scope, kind, basis, checkedOn, ...extra })
const spanish = (name, path) => cite('Spain Ministry of Agriculture · ' + name + ' morphology',
  'https://www.mapa.gob.es/es/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/' + path + '/datos_morfologicos')

const cob = cite('IFCE and SNEUCCN · Cob Normand selection programme, §4',
  'https://www.ifce.fr/wp-content/uploads/2023/01/SIRE-Cob-Normand-PS-2024.pdf#page=11')
const akhal = cite('Akhal-Teke Association of America · Breed standard', 'https://akhal-teke.org/breed/standard/')
const morgan = cite('American Morgan Horse Association · Ideal Morgan', 'https://www.morganhorse.com/about-morgan/ideal-morgan/')
const morganWeight = cite('American Morgan Horse Association · Youth judging guide', 'https://www.morganhorse.com/upload/photos/1828YouthJudgingGuide2010.pdf')
const morganHistory = cite('National Museum of the Morgan Horse · Breed history', 'https://www.morganhorse.com/about/museum/morgan-horse-history/')
const australian = cite('Australian Pony Stud Book Society · Australian Pony standard', 'https://apsb.asn.au/breeds/australian-pony/')
const connemara = cite('Connemara Pony Breeders’ Society · 2025 breeding programme', 'https://cpbs.ie/site/uploads/Phils%20Uploads/The%20Connemara%20Pony%20Breeders%20Breeding%20Programme%202025.pdf')
const dales = cite('Dales Pony Society · Breed standard', 'https://www.dalespony.org/breed-standard/')
const dartmoor = cite('Dartmoor Pony Society · The breed', 'https://dartmoorponysociety.com/the-breed/')
const highland = cite('Highland Pony Society · Breed description', 'https://www.highlandponysociety.com/hps/the-society/breed-description/')
const asturcon = spanish('Asturcón', 'asturcon')
const retuertas = spanish('Caballo de las Retuertas', 'caballo-de-las-retuertas')
const welsh = cite('Welsh Pony and Cob Society · Section B standard', 'https://www.wpcs.uk.com/welsh-pony-1')
const foxTrotter = cite('European Missouri Fox Trotting Horse Association · Breeding programme',
  'https://www.emftha.com/wp-content/uploads/2020/08/Satzung-Teil-B_Zuchtprogramm-Englisch-09-02-2019-1.pdf')
const paint = cite('American Paint Horse Association · History of APHA', 'https://apha.com/about_apha/')
const saddlebred = cite('US Equestrian · American Saddlebred', 'https://www.usef.org/compete/breeds/american-saddlebred')
const akhalHealth = cite('UC Davis Veterinary Genetics Laboratory · Naked foal syndrome', 'https://vgl.vetmed.ucdavis.edu/test/naked-foal-syndrome')
const kerry = cite('Horse Sport Ireland · Kerry Bog Pony studbook', 'https://www.horsesportireland.ie/studbooks/kerry-bog-pony-studbook/')
const terceira = cite('Portugal DGAV · Pónei da Terceira breed standard', 'https://www.dgav.pt/wp-content/uploads/2021/04/Ponei-Terceira_GRGA.pdf')
const catria = cite('Marche regional government · Cavallo del Catria', 'https://bur.regione.marche.it/bur/PDF/2024/N124%20del%2027%20dicembre%202024.pdf')
const andravida = cite('Amalthia · Andravida', 'https://www.amalthia.org/en/breeds/horses/164-andravida/169-andravida')
const sarcidano = cite('Mura et al. · Visual and genetic coat colour in Sarcidano horses', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10885979/')
const lavradeiro = cite('Embrapa · Lavradeiro field characterization',
  'https://ainfo.cnptia.embrapa.br/digital/bitstream/doc/1156136/1/Cavalos-e-Jumentos-do-Brasil-17-x-24-cm-Edicao-com-correcoes-FINAL-3.pdf-ecotipo-cavalo-lavradeiro-79-108.pdf')
const shetland = cite('Shetland Pony Stud Book Society · Breed standard', 'https://www.shetlandponystudbooksociety.co.uk/about-the-breed/breed-standard/')
const newForest = cite('New Forest Pony Breeding & Cattle Society · Breeding programme', 'https://www.newforestpony.com/wp-content/uploads/2026/04/NFPBCS-Breeding-Programme-.pdf')
const mallorqui = spanish('Mallorquín', 'mallorquina')
const trotter = spanish('Spanish Trotter', 'trotador-espanol')
const spanishModel = cite('Spain Ministry of Agriculture · Equine feeding model, Annex I',
  'https://www.mapa.gob.es/dam/mapa/contenido/ganaderia/temas/ganaderia-y-medio-ambiente/balance-de-nitrogeno-e-inventario-de-emision-de-gases/balancealimentarioequidos.pdf')
const taishu = cite('Nagata, Kakoi and Hobo · Phenotypic traits in Taishu horses', 'https://doi.org/10.1016/j.jevs.2024.105233')
const saddlebredRulebook = cite('US Equestrian · Saddlebred division rule book', 'https://files.usef.org/assets/P9yj4EXg1Ig/2024fullrulebook9124.pdf')
const leopard = cite('UC Davis Veterinary Genetics Laboratory · Leopard complex and eye conditions', 'https://vgl.vetmed.ucdavis.edu/test/leopard-complex')
const appaloosa = cite('Appaloosa Horse Club · Registration guidance', 'https://www.appaloosa.com/registration-tips')
const hypp = cite('UC Davis Veterinary Genetics Laboratory · Hyperkalemic periodic paralysis', 'https://vgl.vetmed.ucdavis.edu/test/hypp')
const caspian = cite('Caspian Horse Society · Breed standard', 'https://www.caspianhorsesociety.org.uk/showing')
const caspianHistory = cite('Louise Firouz · The puzzle of the Caspian pony', 'https://www.caspianhorsesociety.org.uk/the-puzzle-of-the-caspian-pony')
const britishPony = cite('National Pony Society · Mountain and Moorland breed standards',
  'https://www.nationalponysociety.com/wp-content/uploads/2025/06/Breed-Standards-MM-2025.pdf')
const irishDraught = cite('Horse Sport Ireland · Irish Draught studbook', 'https://www.horsesportireland.ie/studbooks/irish-draught/')
const arabian = cite('Arabian Horse Association · Judging and conformation', 'https://www.arabianhorses.org/export/content.export/judges-stewards/js-docs/JS_NB_Conformation.pdf')
const nooit = cite('Nooitgedachter Breeders’ Society · Constitution and breed standard', 'https://nooitgedachter.co.za/constitution/')
const friesianHealth = cite('UC Davis Veterinary Genetics Laboratory · Friesian horse hydrocephalus',
  'https://vgl.vetmed.ucdavis.edu/test/friesian-horse-hydrocephalus')
const paintGenetics = cite('American Paint Horse Association · Paint horse genetics', 'https://apha.com/registration/genetics-101/')
const appaloosaHistory = cite('Appaloosa Horse Club · 2026 official handbook', 'https://sub.appaloosa.com/pdfs/rulebook26_3.pdf')
const fjordStandard = cite('Norges Fjordhestlag · 2026 breeding plan', 'https://fjordhest.net/blogg/wp-content/uploads/2026/05/Fjordhest-avlsplan-2026-en-GBpaccepted-2.pdf')
const fjordHistory = cite('Norwegian Fjord Horse Center · Breed history', 'https://norskfjordhestsenter.no/en/norwegian-fjord-horse')

function reportedPairs(id, dimension, values, source, scope, deviations) {
  return values.map((value, index) => point(id + '-' + (index ? 'female' : 'male'), dimension, dimension === 'height' ? 'cm' : 'kg',
    value, source, scope, 'observation', 'population', {
      sex: index ? 'Females' : 'Males',
      ...(deviations && { method: 'The table prints ±' + deviations[index] + (dimension === 'height' ? ' cm' : ' kg') + ' without specifying the dispersion statistic.' }),
    }))
}

function feedingModel(heights, weights) {
  return [['height', 'cm', heights], ['weight', 'kg', weights]].flatMap(([dimension, unit, values]) =>
    (values ?? []).map((value, index) => point('mapa-feeding-' + dimension + '-' + (index ? 'female' : 'male'),
      dimension, unit, value, spanishModel, 'Adult reference value for the Spanish feeding model.', 'typical', 'model', {
        sex: index ? 'Females' : 'Males',
        method: 'Annex I lists the inputs for the nutrient balance model.',
      })))
}

export const profileResearch = {
  'cob-normand': {
    profile: { coatColours: ['Bay', 'Chestnut', 'Seal brown'], markings: ['White leg and facial markings permitted'] },
    measurements: [
      range('ifce-height', 'height', 'cm', 155, 172, cob, 'Cob Normand selection programme. Measured at the withers.'),
      range('ifce-weight', 'weight', 'kg', 550, 900, cob, 'Cob Normand selection programme.'),
    ],
    findings: [
      finding('history', 'origin-carriage', 'From Norman carriage horse to light draught', 'The selection programme traces the breed to the nineteenth-century Carrossier Normand, a Norman carriage horse whose lighter frame and energetic movement remained useful in harness. Today the programme selects for a horse that can also work under saddle, in leisure driving and in competition.', cob),
      finding('conformation', 'cob-frame', 'The carriage horse frame', 'The French standard describes a short, straight back, broad shoulders and hips, a deep chest and a muscular croup. Its limbs should be substantial without heaviness. Bay, chestnut and seal brown are the admitted coat colours, with white face and leg markings permitted.', cob),
      finding('temperament', 'cob-temperament', 'Temperament under harness', 'The programme values an even disposition, responsiveness and the ability to adapt to different jobs. It explicitly links those qualities to driving and mounted patrol work. The standard describes the qualities breeders select for.', cob),
      finding('breeding', 'cob-approval', 'Stallion approval and preservation', 'The French studbook tests young stallions in harness as part of approval. The programme also aims to retain sire diversity by tracking lineages, rotating available stallions and managing how heavily individual sires are used.', cob),
      finding('care', 'cob-outdoor', 'Outdoor rearing', 'The French programme describes the Cob Normand as hardy enough for outdoor rearing. Its selection goals account for several jobs, including draught, ridden work and leisure driving, so the document gives no single workload prescription.', cob),
    ],
  },
  'akhal-teke': {
    measurements: [range('ataa-height', 'height', 'hh', 14.75, 16, akhal, 'American breed association standard.')],
    findings: [
      finding('conformation', 'akhal-outline', 'Long outline and fine coat', 'The American association calls for a long, narrow head, a high-set neck and a strong back with prominent withers. A narrow chest can coexist with a deep girth. A fine coat and sparse mane and tail are part of the standard, which welcomes all colours and white markings and prizes a metallic sheen.', akhal),
      finding('temperament', 'akhal-temperament', 'Responsiveness and sensitivity', 'The breed association describes the Akhal-Teke as sensible and sensitive. Its standard presents that responsiveness alongside stamina and hardiness as part of the desired breed type.', akhal),
      finding('health', 'naked-foal-syndrome', 'Naked foal syndrome', 'UC Davis documents naked foal syndrome as an autosomal recessive condition in the Akhal-Teke. Affected foals can have very little hair and abnormalities of the teeth and digestion. Genetic testing can identify clinically unaffected carriers of the documented variant.', akhalHealth),
    ],
  },
  morgan: {
    profile: { coatColours: ['Chestnut', 'Bay', 'Brown', 'Black'] },
    measurements: [
      range('amha-height', 'height', 'hh', 14.25, 15.5, morgan, 'The association describes the usual interval and acknowledges individuals outside it.', 'reference'),
      range('amha-weight', 'weight', 'lb', 900, 1100, morganWeight, 'Range in the association’s judging guide.', 'reference'),
    ],
    findings: [
      finding('history', 'morgan-history', 'Vermont farms, trotting and westward spread', 'Morgans were working horses on farms in Vermont and northern New England, then gained a reputation as fast trotters. They spread west with migrants and appeared in several nineteenth-century cavalry units. In the early twentieth century the U.S. Government Horse Farm at Weybridge, Vermont, maintained Morgans for the remount programme.', morganHistory),
      finding('conformation', 'morgan-frame', 'Compact frame and natural carriage', 'The judging standard looks for a short, strong back, close coupling through the loin, a deep body and muscular hindquarters. It calls for a high-set tail and a croup that sits no higher than the withers at maturity. Colour carries no weight in judging.', morgan),
      finding('temperament', 'morgan-temperament', 'Breed qualities in judging', 'The association describes alertness, adaptability and tractability as desirable Morgan traits, alongside stamina and an animated way of going.', morgan),
      finding('coat', 'morgan-colours', 'Historic colour distribution and judging', 'Chestnut, bay, brown and black recur in the association’s breed material. Morgan judging does not score coat or eye colour.', morgan, cite('American Morgan Horse Association · The American Morgan', 'https://www.morganhorse.com/upload/photos/172CAG_Complete.pdf')),
    ],
  },
  'australian-pony': {
    measurements: [point('apsb-height-limit', 'height', 'hh', 14, australian, 'Australian Pony Stud Book Society standard.', 'maximum', 'standard')],
    findings: [
      finding('conformation', 'australian-pony-standard', 'A pony built to cover ground', 'The Australian Pony standard describes a fine head, sloping shoulders, a deep girth and strong loins. The feet should be neatly shaped and the stride should cover ground with straight, smooth action. The studbook accepts every coat colour.', australian),
      finding('performance', 'australian-pony-action', 'Movement in the show ring', 'The society looks for free flexion of the joints and a straight stride. The desired movement is smooth, with no emphasis on exaggerated lift.', australian),
    ],
  },
  'connemara-pony': {
    measurements: [range('cpbs-height', 'height', 'cm', 128, 148, connemara, 'Irish breeding programme, breed characteristics.')],
    findings: [
      finding('coat', 'connemara-colours', 'Colours in the Irish breeding programme', 'The programme lists grey alongside bay, brown, chestnut and black. It also documents diluted coats such as buckskin and palomino, several roans and cream dilutions. The colour list is part of the Irish breeding programme.', connemara),
      finding('breeding', 'connemara-studbook', 'Irish studbook oversight', 'The Connemara Pony Breeders’ Society maintains the breeding programme in Ireland under recognition from the Department of Agriculture, Food and the Marine.', connemara),
    ],
  },
  'dales-pony': {
    profile: { coatColours: ['Black', 'Brown', 'Grey', 'Bay', 'Roan'] },
    measurements: [range('dps-height', 'height', 'hh', 14, 14.5, dales, 'Preferred height in the society’s judging standard.')],
    findings: [
      finding('conformation', 'dales-strength', 'Bone, feet and action', 'The Dales standard favours a deep, short-coupled body, powerful thighs and a generous amount of flat bone below the knee. The society calls for broad hooves and fine feathering. Its description of the trot emphasises both knee and hock action and a straight line of travel.', dales),
      finding('temperament', 'dales-temperament', 'Character in the standard', 'The society prizes an alert, intelligent and spirited pony with a kind disposition. The standard describes a working pony that can carry itself energetically as well as pull.', dales),
    ],
  },
  'dartmoor-pony': {
    measurements: [point('nps-dartmoor-height-limit', 'height', 'cm', 127, britishPony, 'Dartmoor Pony Society breed description.', 'maximum', 'standard'),
      ...feedingModel(null, [200, 150])],
    findings: [finding('identity', 'dartmoor-studbook', 'The registered Dartmoor Pony', 'The Dartmoor Pony Society maintains a breed standard with its own requirements for type, colour and size. The description applies to the registered breed, while ponies grazing on Dartmoor can come from different backgrounds.', dartmoor)],
  },
  'highland-pony': {
    measurements: [point('hps-height-limit', 'height', 'hh', 14.5, highland, 'Highland Pony Society maximum.', 'maximum', 'standard')],
    findings: [
      finding('conformation', 'highland-frame', 'A native pony with seasonal coat', 'The Highland Pony Society describes a compact, well-balanced pony with strong quarters and a winter coat with a layer of soft underhair. The breed description lists several dun shades and notes that a dorsal stripe and other primitive markings can occur.', highland),
    ],
  },
  asturcon: {
    measurements: [
      ...reportedPairs('mapa-height', 'height', [130, 130], asturcon, 'Spanish national breed catalogue. Height at the withers.'),
      ...reportedPairs('mapa-weight', 'weight', [275, 250], asturcon, 'Spanish national breed catalogue.'),
    ],
    findings: [finding('conformation', 'asturcon-morphology', 'Profile in the Spanish catalogue', 'The Spanish morphology record describes a compact pony with a full mane and tail and a strong, comparatively short neck. The catalogue describes black and chestnut coats and reports withers height and body weight separately for males and females.', asturcon)],
  },
  'caballo-de-las-retuertas': {
    profile: { coatColours: ['Bay', 'Grey'] },
    measurements: [
      ...reportedPairs('mapa-height', 'height', [142, 140], retuertas, 'Spanish national breed catalogue. Height at the withers.', [3, 3]),
      ...reportedPairs('mapa-weight', 'weight', [341, 343], retuertas, 'Spanish national breed catalogue.', [47, 49]),
    ],
    findings: [
      finding('conformation', 'retuertas-morphology', 'A free-ranging population in the Spanish catalogue', 'The ministry describes the Retuertas horse as a free-ranging population with elastic movement and an even rhythm. The record describes bay as the predominant coat and also lists grey. The ministry’s figures are reported separately by sex, with a spread provided alongside each estimate.', retuertas),
    ],
  },
  'welsh-pony': {
    measurements: [point('wpcs-section-b-limit', 'height', 'hh', 13.5, welsh, 'Welsh Pony, Section B of the society’s studbook.', 'maximum', 'standard')],
  },
  'missouri-fox-trotter': {
    measurements: [range('emftha-height', 'height', 'hh', 14, 16, foxTrotter, 'European breed association programme.')],
  },
  'american-paint-horse': {
    findings: [
      finding('history', 'paint-registry-history', 'A registry for stock-type Paint Horses', 'Rebecca Tyler Lockhart and fellow horse owners formed the American Paint Stock Horse Association in Gainesville, Texas, in 1962. The American Paint Horse Association identifies the black tobiano stallion Bandit’s Pinto as the first horse registered. The organisation was established to record and promote stock-type horses with Paint breeding.', paint),
      finding('health', 'paint-frame-overo', 'Frame overo and lethal white syndrome', 'The Paint Horse Association explains that the frame overo variant can be carried by healthy horses. Foals inheriting two copies have a lethal intestinal disorder. An overo-style coat can arise from different variants, so the registry provides test guidance for breeders.', paintGenetics),
    ],
  },
  'american-saddlebred': {
    profile: { coatColours: ['Chestnut', 'Bay', 'Brown', 'Black'] },
    measurements: [
      range('usef-saddlebred-height', 'height', 'hh', 15, 16, saddlebred, 'Usual size as described by US Equestrian.', 'reference'),
      range('usef-saddlebred-weight', 'weight', 'lb', 1000, 1200, saddlebredRulebook, '2024 Saddlebred division rule book.', 'reference'),
    ],
    findings: [
      finding('history', 'saddlebred-kentucky', 'From Kentucky farm horse to show horse', 'US Equestrian traces the breed to nineteenth-century Kentucky. Saddlebreds worked on farms and as cavalry mounts before show classes gained prominence later in the century. The breed’s registry was established in 1891.', saddlebred),
      finding('conformation', 'saddlebred-conformation', 'Carriage and outline in the show standard', 'The judging guide describes a long neck, a well-defined wither, sloping shoulders and a strong, level back. It allows all colours and discusses how the horse should present itself under saddle and in hand.', saddlebredRulebook),
      finding('performance', 'saddlebred-saddle-seat', 'Saddle seat and the five-gaited division', 'US Equestrian describes the American Saddlebred’s upright carriage and active knee as characteristic of its saddle-seat work. Three-gaited classes show the walk, trot and canter. Five-gaited classes also call for the slow gait and the rack.', saddlebred),
    ],
  },
  appaloosa: {
    findings: [
      finding('history', 'appaloosa-palouse', 'The Palouse and the modern registry', 'The Appaloosa Horse Club traces the breed’s development in the inland Northwest to horse breeding by the Nez Perce. In 1938 the club was established to collect pedigrees, record foundation horses and preserve the breed.', appaloosaHistory),
      finding('coat', 'appaloosa-registry-characteristics', 'Appaloosa characteristics in registration', 'The Appaloosa Horse Club considers mottled skin and eye or hoof characteristics alongside coat pattern and pedigree. The club specifically distinguishes characteristic hoof stripes from ordinary stripes that accompany white leg markings.', appaloosa),
      finding('health', 'appaloosa-eye-conditions', 'Leopard complex and eye conditions', 'UC Davis reports that horses with two copies of the leopard complex variant have congenital stationary night blindness. The same genotype is associated with increased risk of recurrent uveitis. These are distinct eye conditions, and the leopard complex test identifies the variant.', leopard),
    ],
  },
  'american-quarter-horse': {
    findings: [finding('health', 'quarter-hypp', 'Hyperkalemic periodic paralysis', 'UC Davis documents an inherited sodium-channel variant linked to episodes of muscle tremors or weakness in Quarter Horses and related breeds. Genetic testing distinguishes horses with zero, one or two copies of the variant.', hypp)],
  },
  'caspian-horse': {
    measurements: [
      point('chs-caspian-average', 'height', 'hh', 11.5, caspian, 'Mean cited in the Caspian Horse Society standard.', 'average', 'reference'),
      point('chs-caspian-ideal-limit', 'height', 'hh', 12.5, caspian, 'Preferred upper limit in the society standard.', 'maximum', 'standard'),
    ],
    findings: [
      finding('history', 'caspian-firouz', 'Louise Firouz’s field account', 'Louise Firouz described searching for small horses in northern Iran and recording the type she found near the Caspian. Her account describes slight, well-proportioned horses and documents the local working context in which she encountered them.', caspianHistory),
    ],
  },
  'fell-pony': {
    measurements: [point('nps-fell-height-limit', 'height', 'hh', 14, britishPony, 'Fell Pony Society breed description.', 'maximum', 'standard')],
  },
  'exmoor-pony': {
    measurements: [
      { ...range('nps-exmoor-stallions-geldings', 'height', 'hh', 11.75, 12.75, britishPony, 'Exmoor Pony Society standard at maturity.'), sex: 'Stallions and geldings' },
      { ...range('nps-exmoor-mares', 'height', 'hh', 11.5, 12.5, britishPony, 'Exmoor Pony Society standard at maturity.'), sex: 'Mares' },
    ],
  },
  'irish-draught': {
    measurements: [range('hsi-irish-draught-height', 'height', 'cm', 158, 170, irishDraught, 'Preferred size at maturity in the Irish studbook.')],
    findings: [
      finding('conformation', 'irish-draught-bone', 'A working frame with substantial bone', 'The Irish studbook calls for a strong frame with flat bone proportionate to the horse’s build. Its standard describes the required limb quality alongside general balance and movement.', irishDraught),
    ],
  },
  'kerry-bog-pony': {
    profile: { coatColours: ['Brown', 'Black', 'Bay', 'Chestnut', 'Grey', 'Dun'] },
    measurements: [
      { ...range('hsi-males-height', 'height', 'cm', 102, 117, kerry, 'Irish studbook standard.'), sex: 'Stallions and geldings' },
      { ...range('hsi-mares-height', 'height', 'cm', 102, 112, kerry, 'Irish studbook standard.'), sex: 'Mares' },
    ],
    findings: [
      finding('history', 'kerry-bog-work', 'Draught work on the Kerry bogs', 'The Irish studbook associates the pony’s small stature with its long use as a draught animal on the Kerry bogs. Its short, strong limbs and compact body supported work on soft ground.', kerry),
      finding('temperament', 'kerry-character', 'Handling in the studbook description', 'The studbook describes a confident, sensible and sure-footed pony. It connects these traits to the need to work on uneven, soft ground in harness and identifies a calm disposition as desirable.', kerry),
    ],
  },
  'ponei-da-terceira': {
    measurements: [
      point('dgav-height-limit', 'height', 'cm', 148, terceira, 'Withers height at five years of age.', 'maximum', 'standard', { method: 'The standard allows 149 cm when shod on all four feet.' }),
      point('dgav-height-average-males', 'height', 'cm', 130, terceira, 'Average reported in the Portuguese breed leaflet.', 'average', 'reference', { sex: 'Males' }),
      point('dgav-height-average-females', 'height', 'cm', 128, terceira, 'Average reported in the Portuguese breed leaflet.', 'average', 'reference', { sex: 'Females' }),
    ],
    findings: [
      finding('history', 'terceira-transport', 'Island transport and recovery', 'The Portuguese livestock authority records oral accounts of Terceira ponies hauling fish, bread, milk and firewood around the island. It credits Artur da Câmara Machado with seeking out ponies of the older type and breeding them as agricultural practices changed. Portugal formally recognised the breed in January 2014.', terceira),
      finding('temperament', 'terceira-handling', 'Handling and traction', 'The Portuguese description emphasises ease of handling and an aptitude for traction and jumping. It connects those traits to the pony’s use in equestrian education and leisure.', terceira),
    ],
  },
  'cavallo-del-catria': {
    profile: { coatColours: ['Bay', 'Black', 'Chestnut'] },
    measurements: [
      { ...range('marche-adult-males', 'height', 'cm', 145, 160, catria, 'Adult height at the withers.'), sex: 'Males' },
      { ...range('marche-adult-females', 'height', 'cm', 140, 155, catria, 'Adult height at the withers.'), sex: 'Females' },
    ],
    findings: [
      finding('identity', 'catria-apennines', 'A horse of the central Apennines', 'The Marche regional inventory names the Monte Catria massif on the Umbria–Marche border as the horse’s area of origin. It describes a robust horse adapted to grazing on marginal upland pasture.', catria),
      finding('coat', 'catria-colour', 'Coat rules for breeding males', 'The regional inventory admits bay, black and chestnut. Its description specifies bay or black for breeding males.', catria),
      finding('temperament', 'catria-character', 'An even disposition', 'The regional description characterises the Catria horse as even-tempered, with a moderate level of energy.', catria),
    ],
  },
  andravida: {
    measurements: [range('amalthia-height', 'height', 'cm', 150, 165, andravida, 'Reported adult breed type. Height at the withers.', 'reference')],
    findings: [finding('conformation', 'andravida-frame', 'A large horse of Elis', 'The Greek conservation association Amalthia describes the Andravida as a large Greek horse with a relatively substantial head, deep chest and developed croup. It describes the legs as comparatively fine for the size of the body.', andravida)],
  },
  lavradeiro: {
    measurements: [
      point('embrapa-mota-height', 'height', 'cm', 140, lavradeiro, 'Historical field description attributed to Mota et al. (1992).', 'average', 'population'),
      point('embrapa-mota-weight', 'weight', 'kg', 280, lavradeiro, 'Historical field description attributed to Mota et al. (1992).', 'average', 'population'),
    ],
    findings: [
      finding('identity', 'lavradeiro-ecotype', 'Roraima’s Lavradeiro ecotype', 'Embrapa describes the Lavradeiro as a local ecotype of domestic horses whose free-ranging herds became associated with the savannas of northern Roraima. It records crossbreeding with larger horses and documents substantial variation among the animals observed.', lavradeiro),
      finding('conformation', 'lavradeiro-field-type', 'What field surveys recorded', 'A 1992 description reproduced by Embrapa notes short backs, inclined croups and small hooves, as well as a wide range of coats. The corresponding measurements describe the animals in that historical survey.', lavradeiro),
    ],
  },
  sarcidano: {
    findings: [
      finding('conservation', 'sarcidano-laconi', 'Free-ranging horses near Laconi', 'The coat-colour study describes a free-ranging population on the Sarcidano plateau in south-central Sardinia. The study used samples collected during periodic handling and exceptional interventions, including moves prompted by wildfire risk.', sarcidano),
      finding('coat', 'sarcidano-coat-genetics', 'Where visual coat scoring diverged from genetics', 'The researchers compared visual coat identification with genetic results in 90 Sarcidano horses. The comparison identified discrepancies in the underlying base colours. Grey can obscure the base colour as the coat lightens, which is one reason visual scores and genetic testing may describe different things.', sarcidano),
    ],
  },
  'shetland-pony': {
    measurements: [point('spsbs-limit', 'height', 'hh', 10.5, shetland, 'Shetland Pony Stud Book Society registration limit.', 'maximum', 'standard',
      { method: 'Measure with a stick from the withers to the ground with the pony standing level.' }), ...feedingModel(null, [180, 150])],
  },
  'new-forest-pony': {
    measurements: [point('nfpbcs-height', 'height', 'cm', 148, newForest, 'Upper limit for the approved studbook section.', 'maximum', 'standard'),
      ...feedingModel([147, 145], [330, 230])],
  },
  'cavall-mallorqui': {
    measurements: reportedPairs('mapa-weight', 'weight', [467, 456], mallorqui, 'Spanish national breed catalogue.'),
  },
  'trotador-espanol': {
    measurements: [...reportedPairs('mapa-height', 'height', [170, 160], trotter, 'Spanish national breed catalogue. Height at the withers.'),
      ...feedingModel(null, [450, 446])],
  },
  'caballo-de-monte-de-pais-vasco': { measurements: feedingModel([150, 145], [750, 650]) },
  'cavall-pirinenc-catala': { measurements: feedingModel([160, 145], [700, 700]) },
  'cavall-menorqui': { measurements: feedingModel(null, [525, 500]) },
  arabian: {
    measurements: [range('aha-arabian-height', 'height', 'hh', 14.25, 15.25, arabian, 'Arabian Horse Association judging reference.', 'reference'),
      ...feedingModel(null, [350, 350])],
  },
  friesian: {
    measurements: feedingModel(null, [700, 650]),
    findings: [
      finding('health', 'friesian-hydrocephalus', 'Inherited hydrocephalus', 'UC Davis documents a recessive variant associated with hydrocephalus in Friesian foals. A foal can be affected when it inherits the variant from both parents. The laboratory’s test identifies carriers of this specific variant.', friesianHealth),
    ],
  },
  nooitgedachter: {
    measurements: [range('nbssa-height', 'height', 'cm', 138, 168, nooit, 'Range given in the South African breeding society constitution.')],
  },
  'norwegian-fjord-horse': {
    measurements: [range('nfl-desired-height', 'height', 'cm', 135, 150, fjordStandard,
      'Desired withers height in Norway’s 2026 breeding plan. The plan sets no absolute height limit.')],
    findings: [
      finding('history', 'fjord-western-norway', 'Travel in western Norway', 'The Norwegian Fjord Horse Center traces the breed to western Norway and the Nordfjord region. It describes the earlier Westland horse as an important means of travel across mountain routes and along the fjords.', fjordHistory),
    ],
  },
  'oldenburg': { measurements: feedingModel([172, 162], [900, 850]) },
  'irish-cob': { measurements: feedingModel([150, 145], [400, 350]) },
  'portugues-de-desporto': { measurements: feedingModel([160, 150], [500, 500]) },
  'dansk-varmblod': { measurements: feedingModel([169, 167], [550, 500]) },
  'hanoverian': { measurements: feedingModel([178, 164], [596, 544]) },
  'holsteiner': { measurements: feedingModel([173, 163], [610, 544]) },
  'shire': { measurements: feedingModel(null, [1000, 950]) },
  'thoroughbred': { measurements: feedingModel([156, 154], [400, 400]) },
  tsushima: {
    measurements: [point('nagata-study-mean', 'height', 'cm', 122.8, taishu, 'Mean withers height in the Taishu phenotypic study.',
      'average', 'population')],
    findings: [
      finding('coat', 'taishu-seasonal-coat', 'Seasonal colour change in black Taishu horses', 'The authors reported that horses scored as genetically black could look light brown in summer and return to a darker coat in winter. Bay was more common than either black or chestnut in the population they studied.', taishu),
    ],
  },
}
