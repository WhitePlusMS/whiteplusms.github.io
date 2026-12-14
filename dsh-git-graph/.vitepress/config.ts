import type { ProductSite } from './theme/types'
import {readFileSync} from 'node:fs'
import { defineConfigWithTheme } from 'vitepress'
import release from './release.json' with {type:'json'}

const origin = 'https://whiteplusms.github.io'
const repo = 'https://github.com/WhitePlusMS/dsh-git-graph'
// Keep the root and its instant redirect destination verifiable with the same tags.
const verification = [...readFileSync('../index.html','utf8').matchAll(/<meta name="(google-site-verification|msvalidate\.01)" content="([^"]+)"/g)]
  .map(([,name,content]): ['meta',Record<string,string>]=>['meta',{name,content}])
export default defineConfigWithTheme<ProductSite>({
  srcDir: 'pages',
  title: 'Git Graph · WhitePlusMS',
  description: 'Git Graph for DeepSeek Harness Web',
  appearance: false,
  themeConfig: { release, repo },
  locales: {
    root: { label: 'English', lang: 'en' },
    zh: { label: '中文', lang: 'zh-CN' }
  },
  head: [['link', {rel:'icon', href:'/icon.svg', type:'image/svg+xml'}]],
  sitemap: { hostname: origin, transformItems: items => items.map(i=>({...i,url:i.url.replace(/index\.html$/,'')})) },
  transformHead({pageData: p}) {
    if (p.isNotFound) return []
    const path = '/' + p.relativePath.replace(/index\.md$/, '')
    const en = path.replace(/^\/zh\//, '/')
    const zh = path !== en
    const url = origin + path
    return [
      ...(path==='/dsh-git-graph/'?verification:[]),
      ['link',{rel:'canonical',href:url}],
      ...['en','zh-CN','x-default'].map(hreflang => ['link',{rel:'alternate',hreflang,href:origin+(hreflang==='zh-CN'?'/zh':'')+en}] as ['link',Record<string,string>]),
      ['meta',{property:'og:title',content:p.title}],
      ['meta',{property:'og:description',content:p.description}],
      ['meta',{property:'og:type',content:'website'}],
      ['meta',{property:'og:url',content:url}],
      ['meta',{property:'og:image',content:origin+'/media/'+(zh?'zh':'en')+'/share.png'}],
      ['meta',{name:'twitter:card',content:'summary_large_image'}],
      ['script',{type:'application/ld+json'},JSON.stringify({
        '@context':'https://schema.org', '@type':p.frontmatter.home?'SoftwareApplication':'TechArticle',
        url, description:p.description, inLanguage:zh?'zh-CN':'en',
        author:{'@type':'Person',name:'WhitePlusMS',url:'https://github.com/WhitePlusMS'},
        ...(p.frontmatter.home?{name:'dsh-git-graph',applicationCategory:'DeveloperApplication',operatingSystem:'Cross-platform',softwareVersion:release.version,downloadUrl:repo+'/releases/latest',sameAs:[repo,'https://www.npmjs.com/package/@whiteplusms/dsh-git-graph'],offers:{'@type':'Offer',price:0,priceCurrency:'USD'}}:{headline:p.title})
      })]
    ]
  }
})
