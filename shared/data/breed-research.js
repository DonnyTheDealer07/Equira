export const reviewDate = '2026-11-21'
const source = (title, url) => ({ title, url })
const topic = (title, text, ...sources) => ({ title, text, sources })
const national = (title, text) => topic(title, text)

const arabian = source('Arabian Horse Association · Arabian conformation', 'https://www.arabianhorses.org/export/content.export/judges-stewards/js-docs/JS_NB_Conformation.pdf')
const arabianHealth = source('UC Davis Veterinary Genetics Laboratory · Severe combined immunodeficiency and Arabian health tests', 'https://vgl.vetmed.ucdavis.edu/test/scid')
const friesian = source('Friesian Horse Association of North America · KFPS breeding objectives and selection', 'https://fhana.com/about/rules-and-regs/section-2/')
const hanoverian = source('Hannoveraner Verband · Breeding programmes', 'https://www.hannoveraner.com/en/pferdezucht/breeding-programs/')
const americanHanoverian = source('American Hanoverian Society · Breeding programme and registration', 'https://hanoverian.org/wp-content/uploads/2024/09/Hanoverian-Breeding-Rules-FINAL-24May2024.pdf')
const oldenburg = source('Oldenburg Verband · Oldenburg breeding programme', 'https://oldenburger-pferde.com/upload/organisation/Zuchtprogramm_OL-_ENGLISCH_03022023_2.pdf')
const foxTrot = source('Missouri Fox Trotting Horse Breed Association · Fox trot and running walk', 'https://mfthba.com/education/fox-trot-or-running-walk/')
const foxStandard = source('European Missouri Fox Trotting Horse Association · Breeding programme', 'https://www.emftha.com/wp-content/uploads/2020/08/Satzung-Teil-B_Zuchtprogramm-Englisch-09-02-2019-1.pdf')
const foxUses = source('University of Kentucky · Missouri Fox Trotting Horse teaching guide', 'https://afs.mgcafe.uky.edu/files/poster_missouri_fox_trotter.pdf')
const blm = source('US Bureau of Land Management · 2026 on-range population estimates', 'https://www.blm.gov/sites/default/files/docs/2026-03/2026-Wild-Horse-and-Burro-Population-Estimates.pdf')
const welsh = source('Welsh Pony and Cob Society · Section B standard and history', 'https://www.wpcs.uk.com/welsh-pony-1')
const welshSections = source('Welsh Pony and Cob Society · Welsh studbook sections', 'https://www.wpcs.uk.com/the-welsh-breed-descriptions')
const mallorquin = source('Spain Ministry of Agriculture · Mallorquín morphology and coat', 'https://www.mapa.gob.es/es/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/mallorquina/datos_morfologicos')
const mallorquinSociety = source('Spain Ministry of Agriculture · Mallorquín breed association', 'https://servicio.mapa.gob.es/arca2/asociacionesCriadores/102574')
const spain = source('Spain Ministry of Agriculture · Official Spanish livestock-breed catalogue', 'https://www.mapa.gob.es/dam/mapa/contenido/ganaderia/temas/zootecnia/arca/razas/publicaciones-de-interes/libros/libro_razas_09052022_es.pdf')
const marismena = source('Spain Ministry of Agriculture · Marismeña breeding programme', 'https://www.mapa.gob.es/es/ganaderia/temas/zootecnia/programadecriaequinamarismena_tcm30-523379.pdf')
const nooitHistory = source('Nooitgedachter Breeders’ Society · Breed history', 'https://nooitgedachter.co.za/about/')
const nooitStandard = source('Nooitgedachter Breeders’ Society · Constitution and breed standard', 'https://nooitgedachter.co.za/constitution/')
const boerperd = source('SA Stud Book · SA Boerperd pedigree population report', 'https://www.saboerperd.com/wp-content/uploads/2024/01/SA-Boerperd-Population-Report-2018.pdf')
const southern = source('H. C. Marais · Four Southern African horse breeds', 'https://www.fao.org/4/ak990t/ak990t02.pdf')
const manipuri = source('Government of Manipur · Draft pony conservation and development policy', 'https://manipur.gov.in/wp-content/uploads/2014/06/pony-conservation.pdf')
const taishu = source('Yoshihara et al. · Genetic diversity and parentage in Taishu horses', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9843162/')
const insular = source('Insular dwarfism in horses from the Aegean and Japan', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11281976/')
const spanishSport = source('Spain Ministry of Agriculture · Spanish Sport Horse morphology', 'https://www.mapa.gob.es/es/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/caballo-deporte-espanol/datos_morfologicos')
const spanishTrotter = source('Spain Ministry of Agriculture · Spanish Trotter morphology', 'https://www.mapa.gob.es/es/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/trotador-espanol/datos_morfologicos')
const pyrenees = source('Spain Ministry of Agriculture · Catalan Pyrenean horse management', 'https://www.mapa.gob.es/va/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/cavall-pirinenc-catala/usos_sistema')
const pyreneesProgramme = source('Spain Ministry of Agriculture · Catalan Pyrenean horse breeding programme', 'https://www.mapa.gob.es/es/ganaderia/temas/zootecnia/razas-ganaderas/razas/catalogo-razas/equino-caballar/cavall-pirinenc-catala/datos_reglamentacion')
const terceira = source('Portugal DGAV · Terceira Pony history and standard', 'https://www.dgav.pt/wp-content/uploads/2021/04/Ponei-Terceira_GRGA.pdf')
const azores = source('Azores Regional Government · 2026 rare native breed list', 'https://jo.azores.gov.pt/pdf/jornais/I-2026-021-S0.pdf')
const portugal = source('Portugal DGAV · Recognised studbooks and passports', 'https://www.gov.pt/servicos/pedir-a-emissao-do-passaporte/documento-de-identificacao-de-equinos-die-')
const terceiraStudbook = source('Portugal DGAV · Terceira Pony studbook keeper', 'https://www.dgav.pt/animais/conteudo/recursos-geneticos-animais/racas-autoctones/equideos/ponei-da-terceira/')
const portuguesStudbook = source('Portugal DGAV · List of equine studbook keepers', 'https://www.dgav.pt/wp-content/uploads/2026/02/Contactos-RACAS-NAO-AUTOCTONES_19-02-2026.pdf')
const brazilMaternal = source('D-loop haplotype diversity in Brazilian horse breeds', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5596364/')

export const researchTopics = {
  arabian: [
    topic('Conformation and breed type', 'Arabian judging guidance evaluates sound conformation alongside breed type. A broad forehead tapering to a comparatively small muzzle, an arched neck and a high tail carriage help describe the ideal. The standard is a guide for judging, and individuals vary.', arabian),
    topic('Inherited health conditions', 'Severe combined immunodeficiency is an inherited, fatal immune disorder in affected foals. Clinically unaffected carriers can pass on the variant. UC Davis also lists breed-relevant tests for cerebellar abiotrophy, lavender foal syndrome and occipitoatlantoaxial malformation. A test result is specific to the variant tested.', arabianHealth),
  ],
  friesian: [
    topic('Studbook and breeding objectives', 'The Koninklijk Friesch Paarden-Stamboek (KFPS) aims to retain recognisable Friesian breed type while selecting for performance in driving and ridden dressage. Its published aims also account for recreational use. These are selection objectives, so suitability still depends on the individual horse and its training.', friesian),
    topic('Pedigree diversity', 'The KFPS guidance makes avoidance of close matings an explicit concern. A pedigree with a repeatedly represented ancestor can concentrate that ancestor’s contribution. The breed society provides tools for comparing potential matings by pedigree.', friesian),
  ],
  hanoverian: [
    topic('Registry and selection', 'The Hannoveraner Verband oversees the German studbook. North American registration has its own published rules through the American Hanoverian Society, which follows the Hanoverian breeding framework. Registration depends on the applicable rules for parentage and breeding approval.', hanoverian, americanHanoverian),
    topic('Sport breeding and movement', 'The German programme advises deciding whether a mating is primarily aimed at dressage, jumping or eventing. It values the way a horse carries itself through the back, including the ability to move freely while supporting a rider, alongside sound hooves and conformation.', hanoverian),
  ],
  oldenburg: [
    topic('Studbook structure', 'The Oldenburg Verband publishes a breeding programme for its Oldenburg riding-horse studbook. Horses from specifically listed outside breeding populations can be eligible under the programme’s conditions. Written rules define the classes of the studbook and the performance, pedigree and evaluation requirements for entry.', oldenburg),
    topic('Registration and identity', 'A physical resemblance to an Oldenburg is insufficient for registration. The programme uses recorded ancestry and formal studbook eligibility, and distinguishes the Oldenburg programme from separate breeding programmes administered by the association.', oldenburg),
  ],
  'missouri-fox-trotter': [
    topic('Movement and gaits', 'In the fox trot the front legs appear to walk while the hind legs use a trotting action. The diagonal pairs are broken into separate beats, producing the four-beat rhythm of this gait. The US breed association contrasts that sequence with the lateral running walk.', foxTrot, foxStandard),
    topic('Physical standard and uses', 'The European programme specifies 14 to 16 hands and accepts all coat colours. It calls for a balanced frame with a sloping shoulder and sufficient room through the chest. In the United States these horses have been used for trail riding, showing and ranch work.', foxStandard, foxUses),
  ],
  mustang: [
    topic('Population and management', 'The US Bureau of Land Management estimated 61,523 free-roaming horses on the lands covered by its western programme on 1 March 2026. The figure excludes burros and does not count privately kept horses or every free-roaming herd in North America.', blm),
    topic('Herds and distribution', 'Federal reporting is organised by herd area and herd management area. For example, the 2026 report gives separate estimates for areas in Nevada, Utah and Wyoming. These administrative boundaries describe management units within the broad Mustang population.', blm),
  ],
  'welsh-pony': [
    topic('Identity and registration', 'This entry describes Section B of the Welsh studbook. Its height limit is 13.2 hands (137.2 cm), the same as Section C, the Welsh Pony of Cob Type. The Section B standard gives particular weight to a riding-pony outline and action while retaining characteristic pony substance.', welsh, welshSections),
    topic('From hill mounts to riding ponies', 'The society traces Section B to Welsh Mountain Pony ancestry with Arabian and Thoroughbred influence. Its account recalls shepherds using the taller animals as hill mounts and records a 1930 revision of the studbook description that helped shape the modern riding type.', welsh),
  ],
  nooitgedachter: [
    topic('Conservation and breed development', 'South Africa’s Department of Agriculture began the Nooitgedacht station project in 1952 to conserve and select a riding horse derived chiefly from Basotho-type animals. After the state sold its project horses in 1976–77, private breeders continued the work. The society describes 1984 as a milestone in recognition.', nooitHistory, southern),
    topic('Conformation and assessment', 'The society’s standard looks for a compact, evenly balanced horse with substantial limb bone. It describes a square stance and roughly comparable proportions in the forequarters, middle and hindquarters. These criteria form part of an inspection process alongside the pedigree provisions.', nooitStandard),
    topic('Registration and appendices', 'The breed constitution defines several studbook sections and limits where the offspring of certain crosses can enter. It describes, for example, a route for specified crosses to SA Boerperd stock in an appendix. Eligibility depends on the combination of parent registrations and the society’s inspection rules.', nooitStandard),
  ],
  'sa-boerperd': [
    topic('Historical identity and formal breeding', 'The SA Stud Book report traces the breed’s selected ancestry to the Cape Horse and later southern African stock. A society founded at Memel in 1973 formalised inspection and recordkeeping. The SA Boerperd and Cape Boerperd are maintained as distinct records.', boerperd, southern),
    topic('Pedigree and conservation', 'The SA Stud Book population study used pedigrees to examine genetic diversity within the studbook population. Its historical figures describe the animals in that dataset. The latest South African DAD-IS entry separately gives the national reported interval and its observation year.', boerperd),
  ],
  'kaapse-boerperd': [
    topic('Historical identity', 'Accounts of the Cape Horse describe its influence on later southern African riding populations. The Cape Boerperd profile follows the separate Cape registry tradition. Its ancestry overlaps with other South African riding horses, so the registry and the horse’s own pedigree matter when identifying one.', southern),
  ],
  'basuto-pony': [
    topic('Origins and mountain work', 'Marais traces the Basotho pony to southern African horses associated with the historic Cape Horse. In what is now Lesotho, it became a practical riding and pack animal for travel where steep terrain limited wheeled transport. Basotho-type stock also contributed to South Africa’s later Nooitgedacht station project.', southern, nooitHistory),
  ],
  vlaamperd: [
    national('Foundation stock', 'The South African national record traces Vlaamperd formation to imported Dutch Friesian draught horses and locally available stock. It names Cape harness horses, Hackneys and Thoroughbreds among the influences. That account describes the foundation population rather than present-day registration rules.'),
  ],
  'cavall-mallorqui': [
    topic('Conformation and permitted coat', 'Spain’s official profile describes a slender horse with slightly elongated proportions and a gently convex facial profile. Black is the recognised coat, with shades of black and white facial markings permitted. The ministry gives male and female reference heights of 162 and 161 cm and weights of 467 and 456 kg. Its female height differs by 1 cm from the DAD-IS observation shown above.', mallorquin),
    topic('Breed organisation', 'Spain recognises the Asociación de Criadores y Propietarios de Caballos de Raza Mallorquina for the breed. The national distribution data identify the Balearic Islands as the main area of recorded stock, alongside smaller entries elsewhere in Spain.', mallorquinSociety),
  ],
  'caballo-de-las-retuertas': [
    topic('Landscape and identity', 'The official Spanish catalogue links the Retuertas horse to Doñana. Its name refers to places where fresh water collected near the boundary of sandy ground and marsh. The catalogue notes related origins with the Marismeña, while keeping a separate official breed entry.', spain),
  ],
  'caballo-de-deporte-espanol': [
    topic('Sport-horse type and measurements', 'The Spanish ministry reports reference withers heights of 168 cm for males and 164 cm for females, and weights of 550 and 450 kg respectively. Its morphology page lists all coat colours and describes the population without a single conformation standard.', spanishSport),
  ],
  'trotador-espanol': [
    topic('Conformation for harness work', 'Spain’s morphology record describes a broad-bodied horse with a strong back and shoulders, muscular hindquarters and long limbs. It lists withers reference measurements of 170 cm for males and 160 cm for females, and reports bay and chestnut coats and less frequent grey.', spanishTrotter),
  ],
  'cavall-pirinenc-catala': [
    topic('Extensive management and conservation', 'Spain records year-round outdoor grazing as part of the Catalan Pyrenean population’s traditional management. The ministry lists meat production as its main agricultural use and publishes a separate conservation and improvement programme for the breed.', pyrenees, pyreneesProgramme),
  ],
  'ponei-da-terceira': [
    topic('Breed standard and island work', 'Portugal’s breed catalogue describes a compact, proportionate pony. It specifies a maximum withers height at five years of 148 cm unshod or 149 cm with four shoes. The catalogue records historic transport and farm work, as well as aptitude for jumping and dressage.', terceira),
    topic('Conservation in the Azores', 'The Azores’ 2026 official list classifies the Terceira Pony as a rare native breed. The Associação de Criadores de Amigos do Pónei da Terceira manages its recognised studbook.', azores, terceiraStudbook),
  ],
  'portugues-de-desporto': [
    topic('Registry identity', 'Portugal lists the Português de Desporto separately from the Cruzado Português and the Lusitano. The Associação Portuguesa de Criadores de Raças Selectas manages its recognised studbook.', portugal, portuguesStudbook),
  ],
  marismena: [
    topic('Conservation studbook', 'Spain’s approved breeding programme identifies conservation as the objective for the Marismeña. The breeders’ association manages the programme, with DNA-based parentage control for horses in the main section. The programme provides for limits on breeding material where its use would threaten genetic diversity.', marismena),
    topic('Marsh country and the Retuertas', 'The Spanish catalogue situates the Marismeña in the Doñana marsh country. The region also gave rise to the related Retuertas population, which has a separate official entry and conservation context.', spain),
  ],
  'manipuri-pony': [
    topic('Polo and regional history', 'The native pony is closely associated with Sagol Kangjei, the riding game of Manipur from which modern polo developed. The government’s conservation policy treats this sporting role as part of the pony’s cultural importance. India’s DAD-IS account also records racing and earlier military transport.', manipuri),
    topic('Population and preservation', 'Manipur published a draft conservation and development policy in 2016. It recognised the pony as an Indian equine breed of particular importance to the state. The separate 2022 DAD-IS survey figure describes reported numbers in that year, so it cannot on its own establish a current trend.', manipuri),
  ],
  tsushima: [
    topic('Island transport', 'The Taishu horse worked as a pack animal on the steep paths between villages on Tsushima. Researchers cite a historical figure exceeding 4,000 around 1900 and describe the decline that followed mechanised transport. The figure is a historical report rather than a modern census.', taishu),
    topic('Genetic conservation', 'A peer-reviewed study used DNA markers to assess diversity and check parentage. The researchers described a population of only 27 in a 2005 report and documented the increasing role of Tsushima City in maintaining the on-island herd. The breed is one of the eight recognised native Japanese horse breeds.', taishu, insular),
  ],
  'anglo-arabe': [national('Foundation breeding', 'The French record describes the Anglo-Arab as a composite of Arabian and Thoroughbred ancestry. Its breeding identity depends on recorded ancestry and the programme that registers the horse.')],
  aqps: [
    national('Selection for obstacle racing', 'The French account traces selection for cross-country obstacle racing to nineteenth-century breeders in Brittany, Anjou and central France. Fixed obstacles and varied going remained central to the performance sought from the horses.'),
    national('Conformation and racing type', 'The national description compares the structural substance of the riding-horse lines with the sloping shoulder and leaner frame sought in blood horses. It describes the combination as a breeding model rather than a rigid set of morphological measurements.'),
  ],
  ardennais: [national('Development of the heavy type', 'The French record traces the increase in weight and frame of the nineteenth-century Ardennais to crossing with larger draught stock, including Percherons. The selected horses were used in farming and military work into the first half of the twentieth century.')],
  'australian-pony': [national('Foundation pony lines', 'Australia’s national record identifies both Welsh Mountain and Cob lines and English Hackney pony and horse stock among the contributors. Arabian, Timor, Exmoor and Thoroughbred ancestry also appears in its account of the foundation population.')],
  auxois: [
    national('Burgundian origins', 'The Auxois was developed from Burgundy’s local mares with imported draught stallions. France records Percheron influence from the 1840s, followed by Boulonnais and Ardennais or Nivernais stock.'),
    national('From farm work to specialist traction', 'The French record describes a broad chest, powerful short neck and wide back. Although developed for farm work, the Auxois has also been used in woodland extraction, vineyards and harness driving.'),
  ],
  azteca: [national('Conformation and use in Mexico', 'Mexico reports a balanced riding horse with a proportionate head, a generally straight or gently convex profile and a muscular neck. The recorded uses include ridden work, leisure riding and schooling. The national account describes breeding in both temperate and warmer regions.')],
  baixadeiro: [national('Seasonal lowland environment', 'Brazil’s record relates this population to Iberian ancestry and to the Baixada Maranhense lowlands. The same ground can flood seasonally and dry out at other times of year. The record identifies field work in that environment as an important local use.')],
  barbe: [national('Conformation in the national record', 'The national description emphasises a relatively light animal with a substantial neck. It describes a calm working type. That description reflects the reporting population and does not predict the behaviour of an individual Barb.')],
  'belgian-draft': [national('Regional foundation types', 'The Belgian record identifies the Dender, Nivelles and Méhaigne local stocks among the foundations of the modern draft breed. These names describe historical sources within the population, before the later registered breed was consolidated.')],
  'bhotia-pony': [national('Regional type', 'India’s report compares the Bhotia with the Tibetan Pony and describes the reported animals as narrower in build. The comparison concerns visible conformation and does not establish that the two populations are interchangeable.')],
  boulonnais: [
    national('Fish transport and heavy draught', 'France records a lighter mareyeuse type prized for carrying fresh fish from Boulogne towards Paris. A more substantial type served heavier traction. This historical distinction helps explain why descriptions of the breed’s past uses vary.'),
    national('Conformation', 'The French report describes a short head with a broad forehead, relatively small ears, and a heavily muscled neck. It associates the early centre of breeding with the lower Boulonnais around Marquise.'),
  ],
  'brasileiro-de-hipismo': [national('Sport-horse development', 'The Brazilian report lists several imported riding-horse populations, including Holsteiner, Hanoverian and Trakehner, along with Brazilian stock among the foundations. The national record identifies sporting use under saddle and jumping ability as important to the breed’s role.')],
  breton: [national('Local and imported foundations', 'The French record describes the breed as the result of selection from several native Breton horse types. Crossbreeding in the eighteenth and nineteenth centuries changed those populations before the modern standard was consolidated.')],
  burguete: [national('Navarre uplands', 'Spain traces the Burguete to local Jaca Navarra-type stock crossed with imported draught horses, including Breton and Percheron. The national record documents an upland population and lists natural-resource management, meat production and draught among its roles.')],
  'cabalo-de-pura-raza-galega': [national('Galician management and appearance', 'Spain describes medium-sized animals, often with a straight profile and conspicuously long hair on the upper lip. The national account identifies semi-wild management as a feature of the Galician population.')],
  camargue: [national('Wetland management and cattle work', 'The French record links extensive, semi-free management in the Camargue wetlands with maintenance of the breed. Gardians use the horses to work bull herds, and local festivities preserve a separate public and ceremonial role.')],
  campeiro: [national('Highland cattle horse', 'Brazil’s record describes Iberian foundation stock with later influence from Arabian and Thoroughbred stallions. It places the breed in southern uplands, including the Catarinense Highlands, and documents cattle work and riding there.')],
  campolina: [national('Mixed foundation and riding use', 'Brazil records local Criollo stock alongside imported influences, including Andalusian and Anglo-Norman horses and later lines of different saddle breeds. The resulting horse is recorded both for riding and as breeding stock for mules.')],
  canadian: [national('Foundation in Canada', 'The Canadian account dates importation of French foundation horses to the seventeenth century and identifies Breton and Norman contributions. This is an account of the breed’s historical formation in Canada, where later generations were selected locally.')],
  castillonnais: [national('Mountain use and movement', 'The French record describes a light head, deep chest and a stride in which the hindquarters step well forward. It documents seasonal grazing on high summer pastures for horses reared in the breed’s mountain homeland.')],
  'cavallino-della-giara': [national('Environmental setting', 'The Italian account links the Giara pony to dry conditions and marginal land. The national classification and conservation record refer to the population documented in Italy.')],
  'cavallo-del-catria': [national('Local and Maremma ancestry', 'Italy records mountain horses of local stock with Maremmana influence in the Cavallo del Catria. The record links the breed to adaptation to marginal conditions in its area of development.')],
  'ceskomoravsky-belgicky-kun': [national('Imported sires and local mares', 'The Czech record identifies Belgian stallions imported from about 1880 to 1930 as major contributors. A smaller Walloon contribution is recorded from about 1880 to 1910. These stallions were crossed with local mares to develop the Czech-Moravian Belgian draught horse.')],
  'cheval-corse': [national('Conformation and coat', 'France describes the Corsican Horse as a compact, nearly square horse with a short expressive head and abundant mane. The national morphology description places the height approximately between 130 and 153 cm and lists bay and dark brown-to-black colouring.')],
  'cheval-de-race-auvergne': [national('Conformation and coat', 'The French description gives a height interval of 143–157 cm and a body-weight interval of 450–650 kg. It describes a bay coat with well-defined black points, and small ears and head within a medium-framed riding type.')],
  'cheval-du-vercors-de-barraquand': [
    national('History in the Vercors', 'France’s national account cites an eighteenth-century description of stocky mountain horses suited to uneven ground. The later named Vercors de Barraquand breed carried out farm work in the area.'),
    national('Seasonal management and morphology', 'The French record documents movement between winter quarters and high summer pasture. Its type description gives a height of 145–155 cm and bay coats, allowing a limited star marking.'),
  ],
  chummarti: [national('Regional conformation', 'India’s record describes a lightly built pony and compares its appearance with the Spiti type. The comparison provides regional context without establishing that the two names identify the same population.')],
  'cob-normand': [national('Carriage breeding and type', 'The French entry links the Norman Cob’s development to nineteenth-century carriage breeding and the introduction of Norfolk stock from Britain. It describes a medium-height horse with enough substance for harness work, usually bay or chestnut.')],
  'coffin-bay-pony': [national('Foundation ancestry', 'The Australian national record links the Coffin Bay population to Timor Pony stock. Its reported population should be read as an Australian record for this named population.')],
  comtois: [national('Traction and regional work', 'France records continued use of the Comtois for forestry and vineyard traction as well as recreational driving. Its conformation description calls for strong joints, a broad rump and a well-muscled neck suited to sustained work in harness.')],
  'connemara-pony': [national('Studbook and physical standard', 'Ireland identifies the Connemara Pony Breeders Society as the studbook keeper. Its breed description specifies 128–148 cm at the withers and a compact riding type. The same record documents participation in show jumping.')],
  'croatian-coldblood-horse': [national('Valley draught type', 'Croatia describes a wide, heavy horse developed through local mares and imported coldblood stallions. Its national description records a broad forehead, muscular neck and steady stride within the valley working type.')],
  'croatian-posavina-horse': [national('Floodplain horse', 'The Croatian account links the Posavina horse to areas that flood periodically. The morphology report describes a compact body and broad, relatively flat hooves. The foundation account mentions several historical stallion influences, including Nonius and Lipizzaner.')],
  'dansk-varmblod': [national('Performance breeding', 'The Danish account identifies contributions from several European riding-horse populations and Thoroughbreds. The selection programme produced sport horses for work under saddle, particularly dressage and jumping.')],
  darkhad: [national('Selection within the population', 'Mongolia’s record identifies breeding within established lines as a stated direction for the Darkhad. This is a stated strategy and the national record supplies the separately dated population evidence.')],
  'den-jydske-hest': [national('Brewers’ drays', 'Denmark’s record documents use of Jutland horses for brewery drays, including those associated with Carlsberg. The drays illustrate the breed’s historical role pulling loaded vehicles as well as its general farm and transport work.')],
  'doelahest': [national('Hair and appearance', 'The Norwegian profile notes a particularly abundant mane and tail. It records the Dølehest separately from the Scandinavian cold-blooded trotter population in Norway.')],
  'fell-pony': [national('Upland work', 'The reporting record lists shepherding and trekking and describes the breed in relation to mountain country. Its origin account identifies ponies from several parts of England and Friesian influence, while presenting that ancestry as the national account.')],
  'franches-montagnes': [national('Work in the Jura', 'Switzerland documents military use and grazing horses alongside cattle on wooded Jura pastures. Its account records selection from local horses with periodic outside contributions until around 1990.')],
  frederiksborgheste: [national('The Danish royal stud', 'Denmark traces this breed’s foundation to the royal stud in the late seventeenth century. Its record identifies Andalusian and Neapolitan horses among the important contributors to the local stock.')],
  galshar: [national('Steppe environment', 'Mongolia describes the Galshar as a locally developed horse suited to steppe conditions. The report records survival in other areas of the country after horses were moved from that home environment.')],
  'groninger-paard': [national('Regional foundations and imported stallions', 'The Netherlands reports foundations in northern Dutch, German and Danish horses. It places the use of stallions from Oldenburg and East Frisia around 1870 within the Groningen horse’s breeding history.')],
  'hebridean-pony': [national('Historical population', 'The UK record treats the Hebridean Pony as a smaller historical Highland Pony form. It names distinct island varieties associated with Barra, Mull, Rum, Skye and Uist and records the population as lost through crossing.')],
  henson: [national('Foundation programme', 'The French record identifies 1983 as the start of work by the Henson association to build a foundation population. Breeders put riding mares to Fjord stallions in the initial programme.')],
  'hispano-breton': [national('Foundation cross and physical type', 'Spain describes crossing local mares with Breton stallions to form the Hispano-Bretón. Its morphological account describes a comparatively heavy frame and a gently convex facial profile.')],
  'irish-sport-horse': [national('Sport-horse development', 'Ireland’s national account identifies Irish Draught and Thoroughbred stock as historical foundations. It records the population’s principal competition uses as show jumping and eventing.')],
  'jaca-navarra': [national('Former draught use and outdoor management', 'Spain describes a well-proportioned horse with a straight profile and a full mane and tail. The national report records historical draught use and extensive outdoor keeping, with housing mainly in severe weather.')],
  'kathiawari': [national('Head and ancestry', 'India identifies inward-curving ears as a visible feature and describes a comparatively light build. The national record proposes Arabian influence as a historical interpretation rather than a demonstrated genealogy for every line.')],
  'kisberi-felver': [national('Hungarian foundation', 'Hungary identifies English Thoroughbreds and local horses as the foundation of the Kisbér Halfbred. The national figures cover the Hungarian reporting population.')],
  kiso: [national('Twentieth-century population recovery', 'Japan’s account describes a sharp decline in the purebred population during earlier horse improvement schemes. It records renewed breeding for conservation after 1945.')],
  knabstrupper: [national('Foundation family and appearance', 'Denmark’s account traces the foundation to a mare of Spanish origin bred with Frederiksborg stock at Knabstrup in the early nineteenth century. It describes the spotted pattern associated with the breed and notes variation in size.')],
  'l-arabe-barbe': [national('Named foundation populations', 'The national account defines the Arab-Barb by its Arabian and Barb foundations. Both parental populations have separate identities in the catalog.')],
  lavradeiro: [
    national('Free-roaming stock and trained work', 'Brazil links this population to Iberian ancestry and records free-roaming horses in its range. It also records use for herding after animals are trained, distinguishing that role from their unmanaged state.'),
    topic('Maternal diversity in a small study', 'A mitochondrial DNA study found two maternal haplotypes among its ten Lavradeiro horses. The authors discuss geographic isolation as a possible explanation. The sample measured maternal variation, while the population total comes from separate reporting.', brazilMaternal),
  ],
  'ma-opolski': [national('Registry development', 'Poland describes the Małopolski foundation in Austro-Hungarian halfbred horses with Thoroughbred and Arabian ancestry. Records for that type were kept from the late nineteenth century. Poland describes the modern horse as relatively light in build.')],
  'marajoara': [national('Flooded island pastures', 'Brazil documents the Marajoara on Marajó, where prolonged inundation affects pasture. The report describes a medium-sized, muscular horse used for local field work, with likely Portuguese horse ancestry.')],
  'nederlands-trekpaard': [national('A shared coastal foundation', 'The Dutch account traces both the Dutch and Belgian draft populations to earlier heavy horses found across coastal western Europe. The national entry describes the later Dutch population as its own registry and conservation unit.')],
  'newfoundland-pony': [national('Island origins', 'Canada’s account leaves the precise origin unresolved and proposes horses brought from Britain or elsewhere in Europe around the seventeenth century as likely ancestors.')],
  noma: [national('Island origins and small stature', 'Japan’s account characterises the Noma as the smallest of the native Japanese horse populations. It presents transport work on islands of the Inland Sea as a possible early role rather than a settled origin story.')],
  nordestino: [national('Work in the semiarid Northeast', 'Brazil records the Nordestino in a dry outback environment and documents herding and farm work there. Suggested Portuguese ancestors include the Sorraia and Garrano, though the origin account is tentative.')],
  pantaneiro: [
    national('Pantanal adaptation and stock work', 'Brazil describes the Pantaneiro in a region where seasonal flooding changes the available grazing and working ground. The breed is recorded as a horse for field work, with Iberian foundation stock and reported Arabian and Argentine Criollo influences.'),
    topic('Conservation herd at Nhumirim', 'Embrapa started an on-site conservation herd in 1988 at Nhumirim farm in the southern Pantanal. Horses came from multiple breeding sites so the herd represented more than one foundation group.', source('Embrapa · History of Pantaneiro horse conservation', 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1130363/1/Historico-cavalo-pantaneiro-2020.pdf')),
  ],
  persano: [national('Mixed riding-horse foundation', 'Italy’s national record identifies Arabian, Thoroughbred, Anglo-Arab and Salernitano ancestry in the Persano’s foundation. These are historical influences recorded for the population.')],
  'piquira-ponei': [national('Small gaited riding type', 'Brazil describes the Piquira as a very small saddle breed selected for an intermediate gait and used for riding. Its recorded foundations include Iberian and other pony stock.')],
  'polski-kon-sportowy': [national('Multi-discipline breeding', 'Poland’s programme description names dressage, jumping, eventing and driving among the intended disciplines. These objectives reflect selection for performance across different ridden and harness roles.')],
  'poney-francais-de-selle': [national('Riding-pony foundation', 'France identifies local ponies as the foundation, with Arabian, Connemara, Welsh and New Forest stock contributing to the modern riding-pony population.')],
  puruca: [national('Marajó pony', 'Brazil records the Puruca as a small, muscular pony with Shetland and Marajoara foundations. The report identifies work in the fields on Marajó and adaptation to the island’s regularly flooded terrain.')],
  'schweizer-warmblut': [national('Development of the Swiss Warmblood', 'Switzerland records the use of Warmblood and Thoroughbred stallions from nearby countries on Swiss mares. The national account treats the resulting riding horse separately from earlier local populations.')],
  'shagya-arab': [national('Historical foundation and appearance', 'The national account identifies Arabian and local horse foundations. Its recorded physical description includes a refined head, comparatively long neck, fine coat and silky mane and tail.')],
  'skyros-pony': [national('Cultural conservation', 'Greece reports that maintenance of the Skyros pony is now tied to cultural and traditional reasons after earlier farm use declined. The report describes adaptation to bushy mountain terrain.')],
  slaski: [national('Silesian foundations', 'Poland identifies Oldenburg as the principal historical contribution, with East Friesian and other stock also used. The record describes the Silesian as a heavy-framed horse among Polish warmbloods.')],
  'starokladrubsky-kun': [national('Historical breeding and head shape', 'The Czech report identifies Spanish influence in the Kladruber’s early formation and records a convex facial profile and abundant mane and tail as distinctive traits.')],
  suomenhevonen: [national('Four studbook sections', 'Finland records four breeding sections within the Finnhorse, covering work horses, riding horses, trotters and small horses. The sections preserve different performance goals within the breed.')],
  'svensk-ardennerhast': [national('Belgian foundation and Swedish farm work', 'Sweden traces the Swedish Ardennes to Belgian foundation stock. Selection in Sweden established a horse used in agriculture and adapted to local working conditions.')],
  'tokara-pony': [national('Native island population', 'The Japanese record treats the Tokara as a small island variety of Japan’s native horses. The recorded population concerns this named group within Japan.')],
  'trotteur-francais': [national('Trotting foundation', 'France records Anglo-Norman and Norman carriage stock among the French Trotter’s foundations, with Thoroughbred and Hackney contributions. The record describes ancestry underlying the later racing population.')],
  wielkopolski: [national('Regional halfbred lines', 'Poland identifies Poznań stock alongside Trakehner and East Prussian lines in the Wielkopolski foundation. The national record also documents later use of Thoroughbreds and some Hanoverian stock.')],
}

export const breedCorrections = {
  'cavall-mallorqui': {
    coatColours: ['Black'],
    markings: ['White facial markings permitted'],
    weightObservations: { Males: 467, Females: 456 },
  },
  'trotador-espanol': {
    heightObservations: { Males: 170, Females: 160 },
  },
  'akhal-teke': { weightObservations: { Males: 465, Females: 425 } },
  andalusian: { weightObservations: { Males: 512, Females: 412 } },
  'belgian-draft': { weightObservations: { Males: 900, Females: 700 } },
  camargue: { weightObservations: { Males: 425, Females: 425 } },
  'connemara-pony': { weightObservations: { Males: 430, Females: 400 } },
  'dutch-warmblood': { weightObservations: { Males: 700, Females: 600 } },
  'fell-pony': { weightObservations: { Males: 460, Females: 460 } },
  'icelandic-horse': { weightObservations: { Males: 380, Females: 360 } },
  lusitano: { weightObservations: { Males: 500, Females: 450 } },
  'mangalarga-marchador': { weightObservations: { Males: 430, Females: 400 } },
  marwari: { weightObservations: { Males: 365, Females: 340 } },
  percheron: { weightObservations: { Males: 950, Females: 900 } },
  'peruvian-paso': { weightObservations: { Males: 420, Females: 380 } },
}

export const breedAliases = {
  andravida: ['Orinis Ilias'],
  aqps: ['Autre Que Pur-Sang', 'French Chaser'],
  asturcon: ['Poni Asturcón'],
  'australian-waler': ['Waler'],
  azteca: ['Aztec Horse'],
  'belgian-draft': ['Belgian Draught', 'Belgisch Trekpaard'],
  campeiro: ['Marchador das Araucárias'],
  canadian: ['French Canadian', 'Canadien'],
  castillonnais: ['Cheval du Biros', 'Saint Gironnais'],
  'cavall-menorqui': ['Minorcan'],
  'cavallo-maremmano': ['Maremmano'],
  'cheval-corse': ['Cavallu Corsu', 'Paganacciu'],
  'cheval-du-vercors-de-barraquand': ['Cheval du Vercors'],
  'croatian-coldblood-horse': ['Hrvatski hladnokrvnjak', 'Domaći hladnokrvnjak'],
  'croatian-posavina-horse': ['Hrvatski posavac', 'Posavski konj'],
  'dansk-varmblod': ['Danish Warmblood'],
  'den-jydske-hest': ['Jutland Horse', 'Jyder'],
  doelahest: ['Døle Horse', 'Døle-Gudbrandsdal'],
  dosanko: ['Hokkaido Pony'],
  'dutch-warmblood': ['KWPN riding horse'],
  'franches-montagnes': ['Freiberger'],
  frederiksborgheste: ['Frederiksborg Horse'],
  gotlandruss: ['Gotland Pony', 'Skogsruss'],
  'groninger-paard': ['Groningen'],
  'hebridean-pony': ['Western Isles Pony'],
  'irish-draught': ['Irish Draught Horse'],
  'kisberi-felver': ['Kisber Halfbred'],
  'konik-polski': ['Polish Konik'],
  'lac-la-croix-indian-pony': ['Lac Lac Croix Indigenous Pony'],
  landais: ['Poney Landais'],
  lavradeiro: ['Wild Horse of Roraima'],
  losina: ['Caballo Losino', 'Jaca Burgalesa'],
  'ma-opolski': ['Małopolski Horse'],
  mangalarga: ['Mangalarga Paulista'],
  'mangalarga-marchador': ['Mangalarga Mineiro'],
  'nederlands-trekpaard': ['Dutch Draught Horse'],
  noniusz: ['Nonius'],
  nooitgedachter: ['Nooitgedachtperd'],
  'puro-sangue-orientale': ['PSO'],
  sanfratellano: ['Cavallo Sanfratellano'],
  'schweizer-warmblut': ['Swiss Warmblood', 'Demi-Sang CH'],
  'shagya-arab': ['Shagya'],
  slaski: ['Silesian Horse'],
  'starokladrubsky-kun': ['Kladruber', 'Old Kladruby Horse'],
  suomenhevonen: ['Finnhorse'],
  'trottatore-italiano': ['Italian Trotter'],
  'trotteur-francais': ['French Trotter'],
  tsushima: ['Taishu Pony', 'Taishū horse'],
  'welsh-pony': ['Welsh Pony Section B', 'Welsh Section B'],
  wielkopolski: ['Wielkopolski Horse'],
  'zaniskari-pony': ['Zanaskari'],
}
