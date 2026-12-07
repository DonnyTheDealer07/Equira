import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { parseArgs } from 'node:util'
import catalog from '../shared/data/breeds.json' with { type: 'json' }
import original from '../shared/data/media.json' with { type: 'json' }

const { values } = parseArgs({
  options: { approved:{ type:'string' }, supplement:{ type:'boolean' }, 'check-only':{type:'boolean'} },
})
const work = new URL('../.media-work/',import.meta.url)
await mkdir(work,{recursive:true})
const output = new URL('../shared/data/photo-additions.json',import.meta.url)
const cachePath = new URL('url-checks.json',work)
const prior = JSON.parse(await readFile(output,'utf8'))
const endorsements = {
  'lantinus and lynch.jpg': { title: 'FEI · Hanoverian studbook entry for Lantinus 3', url:'https://www.fei.org/horse/GER27873' },
  'paris_eiffel_jumping_2018_-_mjt_nevados_s_et_gregory_wathelet_(cropped).jpg': {
    title:'Polish Horse Breeders Association · Nevados S entry',url:'https://rejestry.pzhk.pl/ogiery-po-alternatywnych-probach.html',
  },
  'falabella miniature horse in shoushan zoo.jpg': {
    title: 'Shoushan Zoo · official copyright notice', url: 'https://zoo.kcg.gov.tw/en/copyright/',
  },
}
const zooSource = 'https://commons.wikimedia.org/wiki/File:Falabella_Miniature_Horse_in_Shoushan_Zoo.jpg'
const checked = new Map(Object.entries(JSON.parse(await readFile(cachePath,'utf8').catch(()=>'{}'))))
const userAgent = process.env.EQUIRA_WIKIMEDIA_AGENT || 'EQUIRA/1.2 (catalog photo link verification; https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)'
let nextRequest=0
async function probe(url) {
  const cached = checked.get(url)
  if (cached?.ok && Date.now() - cached.time < 86_400_000) return cached
  if (cached?.retryAt > Date.now()) return cached
  await delay(Math.max(0,nextRequest-Date.now()))
  const response = await fetch(url,{
    method:'HEAD', headers:{'User-Agent':userAgent}, signal:AbortSignal.timeout(12000),
  }).catch(()=>null)
  nextRequest=Date.now()+525
  const type=response?.headers.get('content-type')?.split(';')[0]
  const wait=Number(response?.headers.get('retry-after'))
  const record={
    ok:Boolean(response?.ok && /^image\/(?:jpeg|png|webp|gif|avif)$/.test(type ?? '')),
    status:response?.status??0,type,time:Date.now(),
    ...(response?.status===429 || response?.status===503
      ? {retryAt:Date.now()+Math.max(5000,(Number.isFinite(wait)?wait:0)*1000)}:{})
  }
  if (record.retryAt && wait > 0 && wait < 60) nextRequest=Math.max(nextRequest,record.retryAt)
  checked.set(url,record)
  return record
}
function paths(photo) {
  const url=new URL(photo.url)
  if (url.origin!=='https://upload.wikimedia.org' || !/^\/wikipedia\/commons\/[a-f0-9]\/\w{2}\//.test(url.pathname)) throw new Error('Unexpected source URL')
  const split=url.pathname.split('/')
  const thumbWidth=photo.width>=1280?1280:photo.width>=960?960:photo.width>=650?500:undefined
  const thumbnail = width => 'https://thumb.wikimedia.org'+url.pathname.replace('/commons/','/commons/thumb/')+'/'+width+'px-'+split.at(-1)
  const thumbnailFirst = thumbnailWidth => ({
    url:thumbnail(thumbnailWidth), width:thumbnailWidth, height:Math.round(photo.height*thumbnailWidth/photo.width),
  })
  return {
    main: thumbWidth && !/\.tiff?$/i.test(split.at(-1)) ? thumbnailFirst(thumbWidth) : {url:url.origin+url.pathname,width:photo.width,height:photo.height},
    small:thumbWidth>500 ? thumbnailFirst(500) : thumbWidth && photo.width>=330?thumbnailFirst(330):undefined,
    original: /image\/(?:jpeg|png|webp)$/.test(photo.mime)?{url:url.origin+url.pathname,width:photo.width,height:photo.height}:undefined,
  }
}
function licence(photo) {
  if (photo.sourceUrl === zooSource && photo.licence === 'Attribution') return 'https://zoo.kcg.gov.tw/en/copyright/'
  if (photo.licence==='Public domain') return photo.licenceUrl || 'https://creativecommons.org/publicdomain/mark/1.0/'
  if (!/^(?:CC BY(?:-SA)? [1-4]\.\d(?: [a-z]{2})?|CC0(?: 1\.0)?)$/i.test(photo.licence)) throw new Error('Unapproved license')
  const url=new URL(photo.licenceUrl.replace(/^http:/,'https:'))
  if (url.origin!=='https://creativecommons.org') throw new Error('Unrecognized license URL')
  return url.href
}
const sourceKey = url => decodeURIComponent(new URL(url).pathname).replaceAll(' ','_').toLowerCase()
const occupied=new Set([...original,...prior.filter(photo=>photo.externalUrl)].map(photo=>sourceKey(photo.sourceUrl)))
const bySha=new Map(prior.map(photo=>[photo.sourceSha1,photo]))
let failures=[]
let verified=0
if (values['check-only']) {
  for (const photo of prior.filter(photo=>photo.externalUrl)) {
    const result=await probe(photo.externalUrl)
    if (result.ok) verified++
    else failures.push({slug:photo.associatedBreed,file:photo.title,status:result.status})
  }
} else {
  const reviewed=values.approved ? [] : JSON.parse(await readFile(new URL('review-index.json',work),'utf8'))
  const primary=JSON.parse(await readFile(new URL('candidates.json',work),'utf8').catch(()=>'[]'))
  const supplemental=JSON.parse(await readFile(new URL('candidates-supplement.json',work),'utf8').catch(()=>'[]'))
  const fromReview=new Map(reviewed.map(photo=>[photo.number,photo]))
  const sources = new Map([...primary,...supplemental].map(photo=>[photo.slug+'|'+photo.file,photo]))
  const approvals = values.approved ? JSON.parse(await readFile(values.approved,'utf8')) :
    (await readFile(new URL('external-reviewed.txt',work),'utf8')).trim().split(/\r?\n/).map(line => {
      const [number,alt]=line.split('|')
      return {...fromReview.get(Number(number)),alt}
    })
  if (!values.approved) {
    const staged = prior.filter(photo=>!photo.externalUrl)
    for (const previous of staged) {
      const found=primary.find(candidate=>candidate.slug===previous.associatedBreed&&candidate.sha1===previous.sourceSha1)
      if (found) approvals.unshift({...found,alt:previous.alt})
    }
  }
  for (const entry of approvals) {
    const photo = entry.sha1 ? entry : sources.get(entry.slug+'|'+entry.file)
    try {
      if (!photo?.sha1 || !catalog.some(breed=>breed.slug===photo.slug) || !photo.photographer ||
          !/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/i.test(photo.sourceUrl ?? '') ||
          !/^[a-f0-9]{40}$/.test(photo.sha1) || !entry.alt || photo.restrictions) throw new Error('Incomplete or restricted file metadata')
      const priorPhoto=bySha.get(photo.sha1)
      const key=sourceKey(photo.sourceUrl)
      if (occupied.has(key) || priorPhoto?.externalUrl || priorPhoto && priorPhoto.associatedBreed!==photo.slug) continue
      const licenseUrl=licence(photo)
      const options=paths(photo)
      let main=options.main
      let result=await probe(main.url)
      if (!result.ok && [400,404].includes(result.status) && options.original && options.original.url!==main.url && photo.width <=1600) {
        main=options.original
        result=await probe(main.url)
      }
      if (!result.ok) throw new Error('Image URL returned '+result.status)
      const variants=[]
      if (options.small && options.small.width < main.width && (await probe(options.small.url)).ok) {
        variants.push({url:options.small.url,width:options.small.width})
      }
      const extra=endorsements[photo.file.toLowerCase()]
      const proof=entry.evidence?.filter(item=>item.title&&item.url) ?? []
      const media={
        title:photo.title.replace(/\.(?:jpe?g|png|webp|tiff?)$/i,''),
        sourceUrl:photo.sourceUrl,photographer:entry.photographer??photo.photographer,
        license:photo.sourceUrl===zooSource?'Government Website Open Information Announcement':photo.licence,
        licenseUrl,attribution:[photo.attribution,'Displayed at a reduced size or cropped to fit.'].filter(Boolean).join(' '),
        alt:entry.alt,externalUrl:main.url,variants,
        width:main.width,height:main.height,associatedBreed:photo.slug,sourceSha1:photo.sha1,
        evidence:[{title:'Wikimedia Commons · original file and identification',url:photo.sourceUrl},...proof,...(extra?[extra]:[])],
      }
      bySha.set(photo.sha1,media)
      occupied.add(key)
      verified++
      if (verified % 10===0) console.log(verified,'direct image links verified')
      if (verified % 5===0) {
        await writeFile(output,JSON.stringify([...bySha.values()],null,2)+'\n')
        await writeFile(cachePath,JSON.stringify(Object.fromEntries(checked)))
      }
    } catch(error) {
      failures.push({slug:entry.slug,file:entry.file,reason:error.message})
    }
  }
  await writeFile(output,JSON.stringify([...bySha.values()],null,2)+'\n')
}
await writeFile(cachePath,JSON.stringify(Object.fromEntries(checked)))
await writeFile(new URL('blocked-links'+(values.supplement?'-supplement':'')+'.json',work),JSON.stringify(failures,null,2))
console.log(verified,'verified;',failures.length,'skipped or unreachable. Total verified external catalog entries', [...bySha.values()].filter(p=>p.externalUrl).length)
if (values['check-only']&&failures.length) process.exitCode=1
