import test from 'node:test'
import assert from 'node:assert/strict'
import { changes, digest, notify } from './indexnow.mjs'

const base = 'https://whiteplusms.github.io/'
const en = base + 'dsh-git-graph/'
const zh = base + 'zh/dsh-git-graph/'
const install = zh + 'install/'

test('首次全量，后续仅处理新增、修改和删除，空差异不联网', async () => {
  const current = { [en]: '1', [zh]: '2', [install]: '1' }
  assert.deepEqual(changes({}, current), [en, zh, install])
  const before = { [en]: '1', [zh]: '1', [en + 'old/']: '1' }
  assert.deepEqual(changes(before, current), [zh, en + 'old/', install])
  await notify(changes(current, current), () => assert.fail('unexpected request'))
  assert.throws(() => changes(before, {}))
  for (const url of [base, base + 'whats-a-benchmark/', en + '../', en + '?q=x', en + '#x', 'https://example.org/dsh-git-graph/']) {
    assert.throws(() => changes({ [url]: '1' }, current))
  }
})

test('忽略构建脚本和包裹标签，识别标题、摘要、正文与链接变化', () => {
  const html = '<title>title1</title><meta name="description" content="summary"><main><a href="/guide/">正文</a></main><script src="a.js"></script>'
  assert.equal(digest(html), digest(html.replace('a.js','b.js').replace('正文','<span>正文</span>')))
  for (const token of ['title1','summary','正文','guide']) assert.notEqual(digest(html), digest(html.replace(token,'changed')))
})

test('先验证所有权，403 后可重试，拒绝错误和未验证请求', async () => {
  const wait = async () => {}
  let attempts = 0
  const request = async (url, options) => {
    if (!options.method) return new Response(new URL(url).pathname.slice(1,-4))
    const body = JSON.parse(options.body)
    assert.equal(url, 'https://api.indexnow.org/indexnow')
    assert.equal(body.host, 'whiteplusms.github.io')
    assert.equal(body.keyLocation, base + body.key + '.txt')
    assert.deepEqual(body.urlList, [en, zh])
    return new Response('', {status: ++attempts === 1 ? 403 : 200})
  }
  await notify([en, zh], request, wait)
  assert.equal(attempts, 2)
  await assert.rejects(notify([en], async () => new Response('wrong'), wait), /exhausted/)
  await assert.rejects(notify([en], async (url, options) => options.method
    ? new Response('', {status: 422}) : request(url, options), wait), /422/)
})
