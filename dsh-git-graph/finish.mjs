import sharp from 'sharp'
import {copyFileSync,readFileSync,existsSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const dist='.vitepress/dist/'
copyFileSync('../index.html',dist+'index.html')
const sitemap=readFileSync(dist+'sitemap.xml','utf8')
const chapters=JSON.parse(readFileSync('.vitepress/theme/chapters.json','utf8'))
const urls=[]
const titles=new Set()
const descriptions=new Set()
const slugs=['','install','git-history','branches','diff-review','repositories','comparison','faq','changelog','ai-code-review','git-plugins','permissions','troubleshooting']
const llms=readFileSync(dist+'llms.txt','utf8')
for(const prefix of ['','zh/']){
 for(const slug of slugs){
  const path=prefix+'dsh-git-graph/'+(slug?slug+'/':'')
  const html=readFileSync(dist+path+'index.html','utf8')
  const url='https://whiteplusms.github.io/'+path
  assert.equal(html.match(/<h1\b/g)?.length,1,path)
  assert(html.includes('rel="canonical" href="'+url+'"'),path)
  assert(llms.includes('('+url+')'),path)
  const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]))
  const [content,crumbs]=schemas
  assert.equal(content.url,url)
  assert.equal(content['@type'],slug?'TechArticle':'SoftwareApplication')
  assert.equal(content.author.name,'WhitePlusMS')
  assert.match(content.dateModified,/^\d{4}-\d{2}-\d{2}$/)
  assert(html.includes('datetime="'+content.dateModified+'"'),path)
  if(slug){
   assert.equal(crumbs['@type'],'BreadcrumbList')
   assert.equal(crumbs.itemListElement[1].item,url)
   assert(html.includes('href="'+content.citation+'"'),path)
  }else{
   assert.equal(html.match(/<summary\b/g)?.length,5,path)
   assert(!html.includes('.gif'),path)
   assert.match(html,/<video\b[^>]*preload="none"/)
   const tour='media/'+(prefix?'zh':'en')+'/full-tour.mp4'
   assert(html.includes('/'+tour) && existsSync(dist+tour),tour)
   for(const {id:name,images} of chapters){
    for(const pic of images){
     const base=dist+'media/'+(prefix?'zh':'en')+'/'+pic.id
     await sharp(base+'.png').resize({width:495,withoutEnlargement:true}).webp({quality:82}).toFile(base+'.thumb.webp')
    }
    const media='media/'+(prefix?'zh':'en')+'/'+name
    assert(html.includes('/'+media+'.webp'),path)
    for(const ext of ['.mp4','.webp']) assert(existsSync(dist+media+ext),media+ext)
   }
  }
  const title=html.match(/<title>(.*?)<\/title>/)?.[1]
  assert(title && !titles.has(title),path)
  titles.add(title)
  assert(content.description && !descriptions.has(content.description),path)
  descriptions.add(content.description)
  assert(sitemap.includes('<loc>'+url+'</loc>'),path)
  urls.push(url)
  if(!slug || slug==='install'){
   const command='dsh plugin --profile web add @whiteplusms/dsh-git-graph'
   assert.equal(html.split('<code>'+command+'</code>').length,2,path)
   assert(html.includes('class="command-modes"'),path)
   assert(html.includes(command+'@latest')===(slug==='install'),path)
  }
 }
}
assert.equal(sitemap.match(/<loc>/g)?.length,urls.length)
console.log('Verified',urls.length,'bilingual pages')
writeFileSync(dist+'sitemap.txt',urls.join('\n')+'\n')
for(const file of ['robots.txt','icon.svg','llms.txt','404.html']) assert(existsSync(dist+file),file)
