import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { decode } from 'he'
import breeds from '../shared/data/breeds.json' with { type: 'json' }

const work = new URL('../.media-work/', import.meta.url)
await mkdir(work, { recursive: true })
const cache = new URL('sources.json', work)
const collected = JSON.parse(await readFile(cache, 'utf8').catch(() => '{}'))
const supplement = process.argv.includes('--supplement')
const outputFile = new URL(supplement ? 'candidates-supplement.json' : 'candidates.json', work)
const userAgent = process.env.EQUIRA_WIKIMEDIA_AGENT || 'EQUIRA/1.1 (equine encyclopedia photo research; Commons attribution workflow)'
let nextRequest = 0
async function wiki(host, params) {
  const url = new URL('/w/api.php', 'https://' + host)
  url.search = new URLSearchParams({ action:'query', format:'json', formatversion:'2', maxlag:'5', ...params })
  if (collected[url.href]) return collected[url.href]
  for (let attempt = 0; attempt < 3; attempt++) {
    await delay(Math.max(0, nextRequest - Date.now()))
    nextRequest = Date.now() + 400
    const response = await fetch(url, { headers:{ 'User-Agent':userAgent }, signal:AbortSignal.timeout(18000) }).catch(() => null)
    if (response?.ok) {
      const body = await response.json().catch(() => null)
      if (body && !body.error) {
        collected[url.href] = body
        await writeFile(cache, JSON.stringify(collected))
        return body
      }
      if (body?.error && body.error.code !== 'maxlag') throw new Error(body.error.code)
    }
    if (response && response.status < 429 && response.status !== 403 && response.status >= 400) break
    const retryAfter = Number(response?.headers.get('retry-after'))
    await delay(Math.max(1400 * (attempt + 1), Number.isFinite(retryAfter) ? retryAfter * 1000 : 0))
  }
  console.warn('No usable response from', host, params.titles?.split('|').length ?? 'search')
  return {}
}
const chunks = (list, size) => Array.from({length: Math.ceil(list.length / size)}, (_,index) => list.slice(index * size, index * size + size))
function plain(html) {
  return decode(String(html ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/gu, ' ').trim()
}
const normalize = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const languages = {
  France:'fr', Spain:'es', Italy:'it', Brazil:'pt', Portugal:'pt', Norway:'no', Sweden:'sv', Finland:'fi', Denmark:'da',
  Germany:'de', Austria:'de', Netherlands:'nl', Czechia:'cs', Poland:'pl', Hungary:'hu', Croatia:'hr', Mongolia:'mn', Japan:'ja', Iceland:'is', Switzerland:'de',
}
const names = {
  andalusian:['Pure Spanish Horse','Pura Raza Española','Andalusian horse'], arabian:['Arabian horse'], friesian:['Friesian horse'],
  'barbe':['Barb horse','Barbe (cheval)'], 'basuto-pony':['Basotho Pony'], 'belgian-draft':['Belgian horse','Brabant (horse)'],
  'american-paint-horse':['American Paint Horse'], 'caspian-horse':['Caspian horse','Caspian (horse)'],
  'cleveland-bay-horse':['Cleveland Bay'], 'clydesdale':['Clydesdale horse'], 'canadian':['Canadian horse'],
  'camargue':['Camargue horse','Camargue (cheval)'], 'criollo':['Criollo horse','Criollo (horse)','Crioulo (cavalo)'],
  'azteca':['Azteca horse'], 'henson':['Henson horse','Henson (cheval)'], 'landais':['Landais pony','Landais (cheval)'],
  'boulonnais':['Boulonnais horse','Boulonnais (cheval)'], 'breton':['Breton horse','Breton (cheval)'],
  'comtois':['Comtois horse','Comtois (cheval)'], 'ardennais':['Ardennes horse','Ardennais (cheval)'],
  'auxois':['Auxois horse','Auxois (cheval)'], 'anglo-arabe':['Anglo-Arabian','Anglo-arabe'],
  'doelahest':['Dølehest','Døle Gudbrandsdal'], 'dosanko':['Hokkaido horse','Hokkaidō Horse','北海道和種'],
  'kiso':['Kiso horse','Kiso (horse)','木曽馬'], 'misaki':['Misaki horse','御崎馬'],'miyako':['Miyako horse','宮古馬'],
  'noma':['Noma horse','野間馬'], 'tokara-pony':['Tokara horse','トカラ馬'],tsushima:['Taishū horse','Taishu horse','対州馬'],
  yonaguni:['Yonaguni horse','ヨナグニウマ'], 'gotlandruss':['Gotland pony','Gotlandsruss'],
  'norwegian-fjord-horse':['Fjord horse','Norwegian Fjord horse','Fjordhest'], 'icelandic-horse':['Icelandic horse','Íslenski hesturinn'],
  'lipizzaner':['Lipizzan','Lipizzaner'], 'shire':['Shire horse'], 'mustang':['Mustang (horse)','Mustang'],
  'oldenburg':['Oldenburg horse','Oldenburg (horse)'], 'hanoverian':['Hanoverian horse'], 'holsteiner':['Holsteiner horse'],
  'poitevin':['Poitevin horse','Poitevin (horse)','Poitevin mulassier'], pindos:['Pindos pony','Pindos (horse)'],
  monchina:['Monchino (horse)','Monchino','Caballo monchino'], 'losina':['Losino horse','Caballo losino'],'burguete':['Caballo Burguete','Burguete horse'],
  'cavall-mallorqui':['Mallorquín horse','Mallorquín','Caballo mallorquín'],'cavall-menorqui':['Menorquín horse','Menorquín','Caballo menorquín'],
  'cavallino-della-giara':['Giara horse','Cavallino della Giara'], 'cavallo-maremmano':['Maremmano','Cavallo maremmano'],
  'cavallo-bardigiano':['Bardigiano','Cavallo bardigiano'],'cavallo-siciliano':['Indigeno Siciliano','Cavallo siciliano','Sicilian horse'],
  'cavallo-agricolo-italiano-da-tiro-pesante-rapido':['Italian Heavy Draft','Cavallo agricolo italiano da tiro pesante rapido'],
  'ceskomoravsky-belgicky-kun':['Českomoravský belgický kůň','Czech-Moravian Belgian'],
  'cesky-teplokrevnik':['Czech Warmblood','Český teplokrevník'],'cesky-sportovni-pony':['Czech Sport Pony','Český sportovní pony'],
  'starokladrubsky-kun':['Kladruber','Kladrubský kůň'], 'kun-kinsky':['Kinsky horse','Kůň Kinský'],
  'moravsky-teplokrevnik':['Moravian Warmblood','Moravský teplokrevník'], 'slezsky-norik':['Silesian Noriker','Slezský norik'],
  'konik-polski':['Konik','Konik polski'], 'slaski':['Silesian horse','Koń śląski'], 'ma-opolski':['Małopolski horse','Koń małopolski'],
  'wielkopolski':['Wielkopolski horse','Koń wielkopolski'], 'polski-kon-sportowy':['Polish Sport Horse','Polski koń sportowy'],
  'den-jydske-hest':['Jutland horse','Den jyske hest'], 'frederiksborgheste':['Frederiksborg horse','Frederiksborghest'],
  'dansk-varmblod':['Danish Warmblood','Dansk Varmblod'],
  'svensk-ardennerhast':['Swedish Ardennes','Svensk ardenner'], 'nordsvensk-brukshast':['North Swedish Horse','Nordsvensk brukshäst'],
  'suomenhevonen':['Finnhorse','Finnish Horse'], 'nordlandshest-lyngshest':['Nordlandshest/Lyngshest','Nordlandshest','Lyngshest'],
  'norsk-kaldblodstraver':['Scandinavian Coldblood Trotter','Norsk kaldblodstraver'],
  'suffolk-punch':['Suffolk Punch','Suffolk Horse'], 'nederlands-trekpaard':['Dutch Draft','Dutch Draught','Nederlands trekpaard'],
  'groninger-paard':['Groningen horse','Groninger paard'], 'cheval-corse':['Corsican horse','Cheval corse'],
  'cheval-de-race-auvergne':['Auvergne horse','Cheval d’Auvergne'], 'cheval-du-vercors-de-barraquand':['Vercors horse','Cheval du Vercors de Barraquand'],
  'croatian-coldblood-horse':['Croatian Coldblood','Hrvatski hladnokrvnjak'], 'croatian-posavina-horse':['Croatian Posavac','Posavac horse','Hrvatski posavac'],
  'murinsulaner-horse':['Međimurje horse','Murinsulaner','Međimurski konj'],
  'mongol-aduu':['Mongolian horse','Монгол адуу'], 'piquira-ponei':['Piquira pony','Pônei Piquira'],
  'puro-sangue-orientale':['Oriental Purebred','Purosangue orientale','Purossangue Orientale'],'portugues-de-desporto':['Portuguese Sport Horse','Cavalo Português de Desporto'],
  vlaamperd:['Vlaamperd','SA Vlaamperd'], 'sa-boerperd':['South African Boerperd','SA Boerperd'],
  nooitgedachter:['Nooitgedachter','Nooitgedacht Pony','Nooitgedacht horse'],'kaapse-boerperd':['Cape Boerperd','Kaapse Boerperd'],
  'welsh-pony':['Welsh Pony and Cob','Welsh Pony (Section B)'], 'welsh-cob':['Welsh Cob (Section D)','Welsh Cob'],
  'welsh-mountain-pony':['Welsh Mountain Pony (Section A)','Welsh Mountain Pony'],
  hackney:['Hackney horse'], morgan:['Morgan horse'], 'franches-montagnes':['Freiberger','Freiberger horse','Franches-Montagnes horse'],
  'noniusz':['Nonius horse','Nonius (horse)','Nóniusz (lófajta)'], kathiawari:['Kathiawari horse','Kathiawari'],
  'australian-waler':['Waler horse','Waler (horse)'],
  'coffin-bay-pony':['Coffin Bay Pony'],
  'caballo-de-las-retuertas':['Retuerta horse','Retuertas horse','Caballo de las Retuertas'],
  'cabalo-de-pura-raza-galega':['Galician pony','Galician horse','Caballo de Pura Raza Gallega','Cabalo de pura raza galega'],
  'caballo-de-monte-de-pais-vasco':['Caballo de Monte del País Vasco','Euskal Herriko mendiko zaldia'],
  'kisberi-felver':['Kisber Felver','Kisbéri félvér','Kisber Felver horse'],
  'trotador-espanol':['Spanish Trotter','Trotador español'], 'trottatore-italiano':['Italian Trotter','Trottatore italiano'],
  'l-arabe-barbe':['Arab-Barb','Arab-Barb horse','Arabe-barbe'], 'sa-miniature-horse':['South African Miniature Horse'],
  marajoara:['Marajoara horse','Cavalo marajoara'], pantaneiro:['Pantaneiro horse','Cavalo pantaneiro'],
  nordestino:['Nordestino horse','Cavalo nordestino'], baixadeiro:['Baixadeiro horse','Cavalo baixadeiro'],
  campeiro:['Campeiro horse','Cavalo campeiro'], puruca:['Puruca horse','Pônei Puruca'],
  'zaniskari-pony':['Zaniskari horse','Zanskari horse','Zaniskari'], deccani:['Deccani horse','Deccani Pony'],
}
const priorityCategories = {
  friesian:['Friesian Horse'], arabian:['Arabian horse'], andalusian:['Andalusian horse'], thoroughbred:['Thoroughbred horses'],
  'akhal-teke':['Akhal-Teke'], 'american-quarter-horse':['American Quarter Horse'], appaloosa:['Appaloosa'],
  shire:['Shire horse'], clydesdale:['Clydesdale horse'], mustang:['Mustangs'], haflinger:['Haflinger'],
  'icelandic-horse':['Icelandic horse'], lipizzaner:['Lipizzaner'], percheron:['Percheron'], marwari:['Marwari horse'],
  'sa-boerperd':['SA Boerperd'], 'kaapse-boerperd':['Boerperd'], nooitgedachter:['Nooitgedachter'],
}
const supplementalCategories = {
  hackney:['Hackney horse'], morgan:['Morgan horse'], 'franches-montagnes':['Freiberger'],
  'basuto-pony':['Basuto pony'], 'cleveland-bay-horse':['Cleveland Bay'],
  'american-saddlebred':['American Saddlebred'], ardennais:['Ardennais'],
  kathiawari:['Kathiawari horses'], noniusz:['Nonius horse'], 'australian-waler':['Waler horse'],
  'norwegian-fjord-horse':['Norwegian fjord horse'], 'dutch-warmblood':['KWPN'],
  'cabalo-de-pura-raza-galega':['Cabalo de Pura Raza Galega'], 'eriskay-pony':['Eriskay pony'],
}
const candidates = new Map()
const stats = {}
const evidence = (slug, file, label, url, via) => {
  if (!/\.(?:jpe?g|png|webp|tiff?)$/i.test(file)) return
  if (/(?:^|\W)(?:flag|coat of arms|logo|icon|map|skeleton|drawing|artwork|painting|statue|portrait painting|stamp|illustration)(?:\W|$)/i.test(file)) return
  const key = slug + '|' + file.replaceAll(' ','_').toLowerCase()
  const existing = candidates.get(key) ?? { slug, file, evidence: [] }
  if (!existing.evidence.some(item => item.url === url)) existing.evidence.push({ label, url, via })
  candidates.set(key, existing)
}
function aliases(breed) { return [...new Set([...(names[breed.slug] ?? []), breed.name, ...breed.alternativeNames])] }
function leadEligible(page, breed) {
  if (page.missing || page.pageprops?.disambiguation !== undefined || !page.pageimage) return false
  const desc = normalize(page.pageprops?.['wikibase-shortdesc'] ?? '')
  const exact = aliases(breed).some(n => normalize(n) === normalize(page.title))
  return exact || /horse|pony|pferd|equine|caballo|cheval|cavall|cavalo|paard|poney|poney|cavallino/i.test(page.title+' '+desc)
}
const supplementSlugs = new Set(Object.keys(supplementalCategories).concat([
    'caballo-de-las-retuertas','caballo-de-monte-de-pais-vasco','kisberi-felver','ceskomoravsky-belgicky-kun',
    'cavallo-siciliano','trotador-espanol','trottatore-italiano','puro-sangue-orientale','l-arabe-barbe',
    'marajoara','pantaneiro','nordestino','baixadeiro','campeiro','puruca','zaniskari-pony','deccani','pindos',
    'coffin-bay-pony','ma-opolski','nooitgedachter','sa-boerperd','vlaamperd',
]))
const titleGroups = new Map([['en', new Map()]])
for (const breed of breeds) {
  if (supplement && !supplementSlugs.has(breed.slug)) continue
  const lang = languages[breed.originCountry]
  for (const code of new Set(['en',lang].filter(Boolean))) {
    const group = titleGroups.get(code) ?? new Map()
    for (const name of aliases(breed)) {
      const key = name[0].toLocaleUpperCase(code)+name.slice(1)
      const groupBreeds = group.get(key) ?? []
      groupBreeds.push(breed)
      group.set(key,groupBreeds)
    }
    titleGroups.set(code,group)
  }
}
for (const [lang, titles] of titleGroups) {
  const host = lang+'.wikipedia.org'
  const before = candidates.size
  for (const group of chunks([...titles.keys()], 36)) {
    const body = await wiki(host,{titles:group.join('|'), redirect:'1', redirects:'1', prop:'pageimages|pageprops',piprop:'name',pilicense:'free'})
    const query = body.query ?? {}
    const redirects = new Map([...(query.normalized??[]),...(query.redirects??[])].map(item=>[item.from,item]))
    const pages = new Map((query.pages??[]).map(page=>[page.title,page]))
    for (const original of group) {
      let target = original
      for (let n=0;n<5&&redirects.has(target);n++) {
        const redirect = redirects.get(target)
        target = redirect.tofragment ? '' : redirect.to
      }
      const page = pages.get(target)
      if (!page) continue
      for(const breed of titles.get(original)??[]) {
        if (!leadEligible(page,breed) || /:|list of|liste |hoof|artwork/i.test(page.title)) continue
        const p = 'https://'+host+'/wiki/'+encodeURIComponent(page.title.replaceAll(' ','_'))
        if (['boerperd','welsh pony and cob'].includes(normalize(page.title)) && !['kaapse-boerperd','welsh-pony'].includes(breed.slug)) continue
        evidence(breed.slug,page.pageimage,page.title,p,'lead photograph')
        ;(stats[breed.slug]??=new Set()).add(p)
      }
    }
  }
  console.log(lang,candidates.size-before,'lead candidates')
}
const commons='commons.wikimedia.org'
for (const [slug,categories] of Object.entries(supplement ? supplementalCategories : priorityCategories)) {
  for (const category of categories) {
    const body = await wiki(commons,{list:'categorymembers',cmtitle:'Category:'+category,cmtype:'file',cmlimit:'16'})
    for(const item of body.query?.categorymembers??[]) evidence(slug,item.title.slice(5),category,'https://commons.wikimedia.org/wiki/Category:'+encodeURIComponent(category.replaceAll(' ','_')),'breed category')
  }
}
const files = [...new Set([...candidates.values()].map(candidate => 'File:'+candidate.file.replaceAll('_',' ')))]
const info = new Map()
for (const titles of chunks(files, 8)) {
  const body = await wiki(commons,{titles:titles.join('|'),redirects:'1',prop:'imageinfo',iiprop:'extmetadata|url|dimensions|mime|sha1',
    iiextmetadatafilter:'Artist|Credit|LicenseShortName|LicenseUrl|License|ImageDescription|Attribution|Categories|Copyrighted|UsageTerms|Restrictions'})
  for (const entry of body.query?.pages??[]) {
    const result = entry.imageinfo?.[0]
    if (!result) continue
    const value = key => plain(result.extmetadata?.[key]?.value)
    info.set(entry.title.replaceAll(' ','_').toLowerCase(),{
      title:entry.title.slice(5), url: result.url, sourceUrl:result.descriptionurl?.split('?')[0], sha1:result.sha1,width:result.width,height:result.height,mime:result.mime,
      photographer:value('Artist'), caption:value('ImageDescription'), attribution:value('Attribution'), restrictions:value('Restrictions'),
      licence:value('LicenseShortName'), licenceUrl:value('LicenseUrl'), licenceKey:value('License'), categories:value('Categories'), copyright:value('Copyrighted'),
    })
  }
  const output = [...candidates.values()].map(candidate=>({...candidate, ...info.get('file:'+candidate.file.replaceAll(' ','_').toLowerCase())}))
  await writeFile(outputFile,JSON.stringify(output,null,2))
}
console.log(candidates.size,'candidates;',info.size,'Commons records;',Object.keys(stats).length,'catalog entries with lead photographs')
