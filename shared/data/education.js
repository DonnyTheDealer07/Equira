import originalPhotos from './media.json' with { type: 'json' }
import newPhotos from './photo-additions.json' with { type: 'json' }
const gallery = [...originalPhotos, ...newPhotos]

const source = (title, url) => ({ title, url })
const umn = source('University of Minnesota Extension · Horse care and management', 'https://extension.umn.edu/horse/horse-care-and-management')
const aspca = source('ASPCA · Horse care', 'https://www.aspca.org/pet-care/horse-care')
const safe = source('Penn State Extension · Working safely around farm animals', 'https://extension.psu.edu/working-safely-around-farm-animals')
const healthy = source('Penn State Extension · Recognizing a healthy horse', 'https://extension.psu.edu/recognizing-a-healthy-horse')
const form = source('University of Missouri Extension · Conformation: Form to function', 'https://extension.missouri.edu/publications/g2837')
const digestion = source('MSD Veterinary Manual · Major digestive organs of the horse', 'https://www.msdvetmanual.com/multimedia/image/major-digestive-organs-of-the-horse')
const colic = source('MSD Veterinary Manual · Overview of colic in horses', 'https://www.msdvetmanual.com/digestive-system/colic-in-horses/overview-of-colic-in-horses')
const genetics = source('UC Davis Veterinary Genetics Laboratory · Equine coat colour genetics', 'https://vgl.vetmed.ucdavis.edu/resources/horse-coat-color')
const fossils = source('American Museum of Natural History · Evolution of horses', 'https://www.amnh.org/exhibitions/permanent/advanced-mammals/evolution-of-horses')
const steppe = source('Librado et al. · Ancient genomes and modern domestic horses', 'https://www.nature.com/articles/s41586-021-04018-9')
const olympics = source('Fédération Équestre Internationale · Stockholm 1912', 'https://www.fei.org/history/olympic-games/1912-stockholm-sweden')
const southern = source('H. C. Marais · Four Southern African horse breeds', 'https://www.fao.org/4/ak990t/ak990t02.pdf')
const horse = source('Oklahoma State University · Breeds of horses', 'https://breeds.okstate.edu/horses')
const saddle = source('American Museum of Natural History · The horse in Mongolian culture', 'https://www.amnh.org/explore/videos/biodiversity/takhi-mongolian-horse/horse-mongolian-culture')
const armyMuseum = source('National Army Museum · Horse power in the First World War', 'https://www.nam.ac.uk/explore/horse-power-first-world-war')
const water = source('University of Minnesota Extension · Cleaning water tanks', 'https://extension.umn.edu/agriculture/animals-and-livestock/horse/cleaning-animal-water-tanks')
const winter = source('University of Minnesota Extension · Winter horse care', 'https://extension.umn.edu/agriculture/animals-and-livestock/horse/caring-for-your-horse-in-the-winter')
const vaccines = source('American Association of Equine Practitioners · Vaccination guidelines', 'https://aaep.org/guidelines-resources/vaccination-guidelines/')
const parasites = source('American Association of Equine Practitioners · Internal parasite control', 'https://aaep.org/resource/internal-parasite-control-guidelines/')
const dentistry = source('American Association of Equine Practitioners · Equine dentistry', 'https://aaep.org/resource/position-on-equine-dentistry/')
const learning = source('International Society for Equitation Science · Training principles', 'https://www.equitationscience.com/ises-training-principles')
const pain = source('Dalla Costa et al. · Development of the Horse Grimace Scale', 'https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0092281')
const respiration = source('MSD Veterinary Manual · Respiratory diseases of horses', 'https://www.msdvetmanual.com/respiratory-system/respiratory-diseases-of-horses/overview-of-respiratory-diseases-of-horses')
const mobility = source('Librado et al. · Ancient genomes and the rise of widespread horse mobility', 'https://www.nature.com/articles/s41586-024-07597-5')
const section = (title, text, ...sources) => ({ title, text, sources })
const cover = name => gallery.filter(item => item.localPath?.endsWith('/' + name + '.webp'))
const breedPhoto = slug => gallery.filter(item => item.associatedBreed === slug)
const reviewed = '2026-11-21'

export const articles = [
  {
    slug: 'care', category: 'Care', title: 'Horse Care & Welfare',
    summary: 'Daily routines, a suitable environment and attentive people are the foundations of good horse care.',
    images: [...cover('field-portrait'), ...breedPhoto('australian-stock-horse').slice(0, 1)], lastReviewed: reviewed, sources: [umn, aspca, healthy],
    content: [
      section('Feeding and nutrition', 'Start with suitable forage, usually grass or hay. Workload, age, dental health and the quality of the forage affect whether extra feed is needed. Keep track of body condition over time and make ration changes gradually with advice from an equine veterinarian or nutritionist.', umn, winter),
      section('Water and hydration', 'Provide ready access to clean water. In cold weather, check that water has not frozen and automatic drinkers still flow. Clean troughs and buckets regularly, since visible algae is only one sign a container needs attention. A change in drinking is easier to spot if the caretaker knows the horse’s normal routine.', water, winter),
      { title: 'Grooming', text: 'Regular grooming gives you time to notice heat, swelling, loose shoes and skin changes. Clean areas under the saddle and girth before tacking up, and use equipment that fits properly.' },
      { title: 'Hoof care', text: 'Pick out feet regularly and arrange routine trimming or shoeing with a qualified farrier. A horse’s workload and hoof growth help determine the interval.' },
      section('Dental care', 'Arrange regular dental examinations with an equine veterinarian. Dropping partially chewed feed, losing weight or taking longer to eat are changes worth reporting. A proper oral examination considers signs of disease and the contribution of teeth and other oral tissues to the horse’s overall health.', dentistry, healthy),
      { title: 'Exercise and recovery', text: 'Increase workload gradually after a layoff. Build in recovery time and adapt the work to the horse’s fitness, the footing and the weather.' },
      { title: 'Stabling and shelter', text: 'Provide clean, well-ventilated shelter and safe footing. Keep bedding dry. Inspect fencing and stabling for gaps, sharp edges or broken fittings.' },
      { title: 'Turnout and company', text: 'Horses benefit from opportunities to move, graze and spend time with compatible companions. Introduce new group members carefully and provide space and multiple access points to resources.' },
      section('Routine veterinary care', 'Keep a record of vaccinations, dental findings and parasite monitoring. The vaccination schedule depends in part on local disease exposure, travel and age. A veterinarian can use faecal egg counts to assess shedding and reduction tests to check treatment effectiveness when designing a parasite control plan.', vaccines, parasites),
      section('Monitoring body condition', 'Look at changes over time and use hands as well as eyes, particularly under a heavy winter coat. Compare fat cover around the ribs, neck and tail head. Record changes consistently so they can inform a discussion about forage, workload or a dental or medical assessment.', winter),
      section('Planning for illness', 'Know how to contact your equine veterinarian out of hours. If a horse shows possible abdominal pain, describe when it was last behaving normally and what changed, such as repeated rolling, sweating or loss of appetite. Seek professional advice promptly. This guide provides general education, and care decisions should be made with the horse’s veterinarian.', colic),
      { title: 'Responsible ownership', text: 'Plan for everyday costs, emergencies and the horse’s long-term care. Learn what is normal for the individual horse so that changes in appetite, movement or demeanour are easier to notice.' },
    ],
  },
  {
    slug: 'behaviour', category: 'Behaviour', title: 'Reading Horse Behaviour',
    summary: 'A practical guide to the signals horses give through posture, expression, movement and sound.',
    images: [...cover('field-close'), ...breedPhoto('breton').slice(0, 1)], lastReviewed: reviewed, sources: [umn, safe, healthy],
    content: [
      { title: 'Read the whole horse', text: 'Look at posture, muscle tension and where the horse is directing its attention. Consider what changed in the surroundings and how this horse usually behaves.' },
      { title: 'Ears and attention', text: 'Ears can turn towards a sound or whatever has the horse’s attention. Ears pressed flat against the head, especially with tense lips or a threat to kick, are a reason to give the horse space.' },
      { title: 'Tail and facial movement', text: 'Tail swishing can drive off flies and may also accompany agitation. Pay attention to repeated changes alongside tension in the muzzle, eyes or body.' },
      { title: 'Vocal communication', text: 'A whinny can help horses locate one another when separated. A quieter nicker can occur during a greeting or in anticipation of feeding.' },
      { title: 'Herd behaviour', text: 'Horses form social relationships, and compatible companions may rest near one another or groom each other. Competition at feeding points can change how a group behaves.' },
      section('Fear, stress and pain', 'A horse may freeze, move away or become agitated when it perceives a threat. Watch for changes from the horse’s usual posture and behaviour. A research scale for pain after surgery uses several facial features together, including changes around the eyes and muzzle. The context and the full set of signs matter when deciding to seek help.', pain, learning, healthy),
      section('Learning and bonding', 'Horses learn associations and also learn from the consequences of an action. Keep signals distinct and build a response in small steps. When a horse struggles after a change of rider or location, return to a simple version of the exercise in that setting and check which cue it is following.', learning),
      section('Habituation and context', 'A horse can become less reactive to a repeatedly encountered stimulus. Training principles distinguish gradual exposure from exposure that provokes sustained fear. Allow room to respond safely and reduce the difficulty when the horse is struggling.', learning),
      { title: 'Safe interaction', text: 'Let the horse know you are there, approach where it can see you, and avoid standing directly behind it. Ask an experienced handler for help with an unfamiliar horse.' },
    ],
  },
  {
    slug: 'anatomy', category: 'Anatomy', title: 'Horse Anatomy',
    summary: 'Learn to locate the main parts of a horse and understand the body systems that support movement, breathing and digestion.',
    images: breedPhoto('asturcon').slice(0, 1), lastReviewed: reviewed, sources: [form, digestion, colic, healthy],
    content: [
      section('Body landmarks', 'The withers are the ridge above the shoulder where height is measured. The barrel contains the rib cage. The hock is the large joint complex partway down the hind leg. The fetlock sits below the cannon bone and above the pastern.', form),
      section('Skeleton', 'The forelimb hangs from the trunk in a sling of muscle and connective tissue. The hind limb transmits force to the body through the pelvis. Below the knee or hock, the cannon bone carries load down to the fetlock and structures inside the foot.', form),
      section('Muscles and tendons', 'Large muscles over the hindquarters extend the hip and produce much of the propulsive force when a horse accelerates. Tendons connect muscles to bone. The strong tendons running down the lower limb transmit force while the fetlock moves under load.', form),
      section('Hoof', 'The wall is the tough outer horn. It helps bear weight and encloses deeper structures. Look at the sole view in the diagram to find the triangular frog between the heels. In practice, assessment considers the shape of the whole foot and how it meets the ground.', form),
      section('Digestion', 'Feed travels from the stomach to the small intestine, where many nutrients are absorbed. Microbes in the cecum and large colon ferment fibre, supplying compounds the horse can use for energy. This system explains the importance of forage and the value of gradual dietary changes.', digestion, colic, umn),
      section('Respiration', 'Air passes from the nostrils through the upper airway, larynx and trachea. Branching airways deliver it to the lungs. A veterinarian may examine the airway during exercise if abnormal noise or restricted airflow only appears under exertion.', respiration),
    ],
  },
]

const event = (slug, period, title, description, sources, order, images = []) => ({ slug, period, title, description, sources, order, images })
export const historyEvents = [
  event('evolution','Deep time','An evolutionary family tree','The fossil record shows many branches of the horse family. Some had three toes, others had one. The modern horse’s single weight-bearing toe is one outcome of that long evolutionary history.',[fossils],1),
  event('botai','Fourth millennium BCE','Earlier horse husbandry at Botai','Genomic evidence supports intensive management of a horse lineage at Botai in Central Asia. Researchers distinguish that local episode from the later expansion of the lineage ancestral to most present-day domestic horses.',[mobility],1.5),
  event('domestication','Around 2200 BCE','The ancestry of modern domestic horses','Ancient genomes trace the main ancestry of modern domestic horses to the western Eurasian steppes. The lineage expanded rapidly across Eurasia from about 2200 BCE, accompanying a period of widespread mobility.',[steppe,mobility],2),
  event('chariots','Second millennium BCE','Horses and chariots','In Bronze Age Eurasia, the spread of the modern domestic lineage coincided with the emergence of technologies such as the spoked-wheel chariot.',[steppe],3),
  event('riding-cultures','Across centuries','Travel, herding and exchange','Riding and pack horses extended how far people could travel. In Mongolia, horses have remained central to herding, transport and seasonal festivities.',[saddle],4),
  event('draft','Before widespread mechanisation','The work of the draught horse','Heavy horses powered work on farms and hauled loads by road. Breeds such as the Clydesdale reflect selection for strength and work in harness.',[horse, source('Oklahoma State University · Clydesdale horses','https://breeds.okstate.edu/horses/clydesdale-horses')],6,breedPhoto('clydesdale')),
  event('southern-africa','19th and 20th centuries','Horse breeds in Southern Africa','The history of the Cape Horse links several later regional breeds, including the Basotho Pony, the Nooitgedachter and the two Boerperd breeds.',[southern],7,breedPhoto('kaapse-boerperd').slice(0, 1)),
  event('olympics','1912','Equestrian sport at Stockholm','Dressage, eventing and jumping appeared together at the Stockholm Olympic Games, establishing the three-discipline programme used today.',[olympics],8),
  event('war-and-transport','1914–1918','Horses in First World War transport','During the First World War, horses served as mounts, carried loads and pulled vehicles. Pack and draught animals made up most of the British Army’s horses on the Western Front in 1917. The demands of military service brought many horses far from their home farms and towns.',[armyMuseum],8.5),
  event('today','Today','Sport and living traditions','Horses still take part in work, competition and recreation. Equestrian sport encompasses Olympic disciplines and events such as driving, endurance and vaulting.',[source('Fédération Équestre Internationale · Disciplines','https://www.fei.org/disciplines')],9),
]

const colour = (slug, name, swatch, description, mechanism, examples, order, images = []) =>
  ({ slug, name, swatch, description, genetics: mechanism, examples, order, sources: [genetics], images })
export const coatColours = [
  colour('bay','Bay','#75432d','A reddish or brown body, with a black mane, tail and lower legs.','With a functional Extension allele, a dominant Agouti allele restricts black pigment to the points.',['Bright bay','Dark bay'],1,cover('coat-bay')),
  colour('black','Black','#292723','Black pigment extends over the body as well as the mane and tail.','Functional Extension allows black pigment. Recessive Agouti variants allow it to extend beyond the points.',['Fading black','Non-fading black'],2,breedPhoto('friesian')),
  colour('chestnut','Chestnut','#a05937','A red to copper body, with a red, lighter or flaxen mane and tail.','Two recessive red-factor alleles at Extension prevent production of black pigment in the hair. A flaxen mane can appear pale against a chestnut body and can be mistaken for a cream dilution.',['Liver chestnut','Flaxen chestnut'],3,[...cover('coat-chestnut'), ...breedPhoto('haflinger')]),
  colour('grey','Grey','#aeb0ad','A horse with progressive lightening of pigmented hair with age.','A dominant variant near STX17 causes progressive greying over the underlying base coat.',['Dapple grey','Flea-bitten grey'],4,breedPhoto('andalusian')),
  colour('palomino','Palomino','#c49d61','A golden body with a pale mane and tail.','One cream allele on a chestnut base produces palomino.',['Golden palomino','Light palomino'],5,cover('field-close')),
  colour('buckskin','Buckskin','#927143','A tan or gold body with black points.','One cream allele on a bay base produces buckskin.',['Golden buckskin'],6,cover('quarter')),
  colour('dun','Dun','#8e7556','A diluted body often showing a dorsal stripe and barring on the legs.','Dun is associated with regulatory variation around TBX3. Some non-dun horses can also retain primitive markings.',['Bay dun','Red dun','Grullo'],7,breedPhoto('norwegian-fjord-horse')),
  colour('roan','Roan','#94878d','White hairs are mixed through the body, with a more solid-looking head and legs.','Classic roan is associated with variation at or near KIT. Test availability and interpretation depend on the population.',['Bay roan','Blue roan','Red roan'],8,cover('coat-roan')),
  colour('cream','Cream dilutions','#ddcba9','Two cream copies produce pale coats, often with pink skin and blue eyes.','Cream is a dilution variant in SLC45A2. Two copies yield cremello, perlino or smoky cream, depending on base colour.',['Cremello','Perlino','Smoky cream'],9,cover('coat-cream')),
  colour('pinto','Pinto patterns','#7c553d','Large white patches interrupt the base coat in several distinct patterns. In tobiano, white commonly crosses the back. Splash often produces a wide blaze and white extending up from the legs or belly.','Multiple genetic mechanisms can produce spotting. Tobiano and frame overo have different causes. Two copies of the frame overo variant can cause lethal white overo syndrome. A veterinarian or genetics laboratory can advise on testing where pedigree or markings suggest a risk.',['Tobiano','Frame overo','Splashed white'],10,cover('coat-pinto')),
  colour('leopard','Appaloosa patterns','#c6ac92','Leopard complex markings can include a spotted blanket or spots across much of the body. Leopard complex can occur in multiple breeds.','The LP variant contributes to leopard complex. Pattern modifiers, including PATN1, influence how much white is visible. Other observed features can include mottled skin and striped hooves.',['Leopard','Spotted blanket','Fewspot'],11,breedPhoto('appaloosa')),
  colour('white-markings','White markings','#e3ded0','White areas on the face or lower legs are commonly described by their shapes and positions.','White markings reflect areas where pigment is absent. Several genes can contribute to white spotting, and names for ordinary markings describe appearance.',['Star','Blaze','Sock','Stocking'],12,cover('coat-markings')),
]

const factPhotos = { withers: 'asturcon', forage: 'breton', spotting: 'appaloosa' }
const fact = (slug, title, description, category, sources, relatedBreeds = []) =>
  ({ slug, title, description, category, sources, relatedBreeds, images: factPhotos[slug] ? breedPhoto(factPhotos[slug]).slice(0, 1) : [] })
export const facts = [
  fact('single-toe','A horse stands on one toe per foot','Modern horses bear weight on a single digit. Fossil relatives include species that retained three toes.', 'Anatomy',[fossils]),
  fact('withers','Height is measured at the withers','The withers sit where the neck meets the back. Measuring there gives a consistent reference point when the horse moves its head.', 'Anatomy',[form]),
  fact('hindgut','Horses use microbes to digest fibre','Microbes in the cecum and colon ferment fibre and produce compounds the horse can use for energy.', 'Anatomy',[digestion, colic]),
  fact('horse-evolution','Horse evolution branches','The fossil record includes small late forms as well as large ones. Body size did not increase steadily along every lineage.', 'History',[fossils]),
  fact('bronze-age','Genomes trace a Bronze Age expansion','Ancient DNA reveals the rapid spread of the main ancestors of modern domestic horses through Eurasia.', 'History',[steppe]),
  fact('stockholm','Three sports came together in Stockholm','Dressage, eventing and jumping all appeared at the Stockholm Games in 1912.', 'History',[olympics]),
  fact('nooitgedacht','A research station gave a breed its name','The Nooitgedacht station near Ermelo housed the 1950s programme that developed the South African Nooitgedachter.', 'Breeds',[southern],['nooitgedachter']),
  fact('grey','Grey is a changing coat','A grey horse may be born with a dark or coloured coat and grow progressively lighter.', 'Coats',[genetics]),
  fact('cream','Cream can act in one or two copies','The cream variant changes appearance differently in one copy and two. The result also depends on the base colour.', 'Coats',[genetics]),
  fact('bay','A bay’s points carry black pigment','On a bay horse, Agouti limits black pigment mainly to the mane, tail and lower legs.', 'Coats',[genetics]),
  fact('spotting','White patterns have different genetic causes','Tobiano, frame overo and splashed white are distinct forms of white spotting and are associated with different variants.', 'Coats',[genetics]),
  fact('hooves','A hoof check can also be a shoe check','Picking out the feet gives you a chance to notice stones or a loose shoe as well as checking the hoof itself.', 'Care',[aspca]),
  fact('forage','Forage is the basis of most horse diets','Grass or good-quality hay supplies the foundation of a typical horse’s diet. Rations should be adapted to the individual.', 'Care',[umn,aspca]),
  fact('facing-direction','Ears help reveal direction of attention','A horse can aim its ears towards sounds. Pair what you see in the ears with the posture and situation.', 'Behaviour',[safe,healthy]),
  fact('olympic-eventing','Eventing tests three different skills','Modern eventing includes dressage, cross-country and jumping.', 'Sport',[source('Fédération Équestre Internationale · History of eventing','https://www.fei.org/stories/sport/eventing/history-eventing')]),
  fact('botai-lineage','Humans managed horses before the Bronze Age expansion','Ancient genomes identify an earlier episode of local horse husbandry at Botai. The rapid spread of the main modern domestic lineage took place later, from about 2200 BCE.', 'History',[mobility]),
  fact('black-pigment-silver','Silver can be hidden on a chestnut coat','Silver lightens black pigment. A horse with a chestnut base can carry the silver variant without showing that classic dilution in its red hair.', 'Coats',[genetics]),
  fact('dun-dorsal-stripe','A dorsal stripe alone cannot identify dun','Some horses with a non-dun variant can retain a dark stripe or other primitive markings while lacking the characteristic body dilution.', 'Coats',[genetics]),
  fact('water-freezing','A trough can look full while the supply is frozen','In cold weather caretakers should check the flow in automatic waterers and make sure horses can drink freely. Water temperature can also affect intake.', 'Care',[water,winter]),
  fact('pain-expression','Research measures groups of facial changes','The original Horse Grimace Scale study examined several facial features together in horses undergoing routine castration. Its findings support observation alongside other information about the horse.', 'Behaviour',[pain]),
  fact('section-b-c','Two Welsh studbook sections share a height limit','Sections B and C both have a 13.2 hands limit under the Welsh Pony and Cob Society standard. Section B emphasises riding-pony type, while Section C is the pony of Cob type.', 'Breeds',[source('Welsh Pony and Cob Society · Breed descriptions','https://www.wpcs.uk.com/the-welsh-breed-descriptions')],['welsh-pony']),
]
