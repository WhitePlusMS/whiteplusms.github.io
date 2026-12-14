import {copyFileSync,readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const dist='.vitepress/dist/'
copyFileSync('../index.html',dist+'index.html')
const sitemap=readFileSync(dist+'sitemap.xml','utf8')
for(const prefix of ['','zh/']){
 for(const slug of ['','install/','git-history/','branches/','diff-review/','repositories/','comparison/','faq/','changelog/']){
  const path=prefix+'dsh-git-graph/'+slug
  const html=readFileSync(dist+path+'index.html','utf8')
  assert(html.includes('<h1') && html.includes('rel="canonical"') && html.includes('application/ld+json'),path)
  assert(sitemap.includes('https://whiteplusms.github.io/'+path+'</loc>'),path)
  if(slug==='install/'){
   const table=html.match(/<table class="compat">[\s\S]*?<\/table>/)?.[0] ?? ''
   for(const pin of ['', '@1.0.2']){
    assert(table.includes('<code>dsh plugin --profile web add @whiteplusms/dsh-git-graph'+pin+'</code>'),path+pin)
   }
  }
 }
}
for(const file of ['robots.txt','icon.svg','llms.txt','404.html']) assert(existsSync(dist+file),file)
