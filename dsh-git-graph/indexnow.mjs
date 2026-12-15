import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'

const origin = new URL('https://whiteplusms.github.io/')
// A public proof of control, served from the root for both language directories.
const key = 'bdc902cc7f6b2291b955d1d2a1603bf8'
const keyLocation = new URL(key + '.txt', origin).href

function checkedPath(url) {
  const parsed = new URL(url)
  assert(parsed.origin === origin.origin && url === origin.origin + parsed.pathname &&
    /^\/(zh\/)?dsh-git-graph\/([a-z0-9-]+\/)*$/.test(parsed.pathname), 'Invalid Git Graph URL: ' + url)
  return parsed.pathname.slice(1)
}

export function digest(html) {
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
  const main = html.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)?.[1]
  assert(title && description && main, 'Missing page metadata or main content')
  const text = main.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  const links = [...main.matchAll(/\b(?:href|src|alt|poster)="([^"]+)"/g)].map(match => match[1])
  return createHash('sha256').update(JSON.stringify([title, description, text, links])).digest('hex')
}

export function snapshot(dist) {
  const urls = readFileSync(join(dist, 'sitemap.txt'), 'utf8').trim().split(/\r?\n/)
  assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URL')
  return Object.fromEntries(urls.map(url => {
    const html = readFileSync(join(dist, checkedPath(url), 'index.html'), 'utf8')
    return [url, digest(html)]
  }))
}

export function changes(previous, current) {
  assert(Object.keys(current).length, 'Empty snapshot')
  const urls = new Set([...Object.keys(previous), ...Object.keys(current)])
  return [...urls].filter(url => {
    checkedPath(url)
    return previous[url] !== current[url]
  })
}

async function retry(operation, wait) {
  for (const delay of [0, 15000, 30000, 60000]) {
    if (delay) await wait(delay)
    try {
      const result = await operation()
      if (result) return
    } catch (error) {
      if (error.name !== 'TimeoutError' && !(error instanceof TypeError)) throw error
      console.warn(error.message)
    }
  }
  throw Error('IndexNow retries exhausted')
}

export async function notify(urls, request = fetch, wait = sleep) {
  console.log('IndexNow changed URLs:', urls.length)
  if (!urls.length) return
  urls.forEach(checkedPath)
  await retry(async () => {
    const response = await request(keyLocation, { redirect: 'error', signal: AbortSignal.timeout(15000) })
    return response.ok && (await response.text()).trim() === key
  }, wait)
  for (let i = 0; i < urls.length; i += 10000) {
    const urlList = urls.slice(i, i + 10000)
    await retry(async () => {
      const response = await request('https://api.indexnow.org/indexnow', {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(30000),
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: origin.host, key, keyLocation, urlList }),
      })
      console.log('IndexNow HTTP', response.status, 'URLs:', urlList.length)
      if ([200, 202].includes(response.status)) return true
      if ([403, 408, 429].includes(response.status) || response.status >= 500) return false
      throw Error('IndexNow rejected the request: ' + response.status)
    }, wait)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = '.vitepress/dist'
  if (process.argv[2] === 'prepare') {
    const current = snapshot(dist)
    writeFileSync(join(dist, key + '.txt'), key)
    writeFileSync('indexnow-current.json', JSON.stringify(current))
    console.log('Prepared IndexNow URLs:', Object.keys(current).length)
  } else if (process.argv[2] === 'notify') {
    const previous = JSON.parse(readFileSync('indexnow-last.json', 'utf8'))
    const current = JSON.parse(readFileSync('indexnow-current.json', 'utf8'))
    await notify(changes(previous, current))
  } else throw Error('Expected prepare or notify')
}
