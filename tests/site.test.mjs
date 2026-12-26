// Run after a build: the color rules, then every link, anchor and file in dist/.
import assert from 'node:assert/strict'
import { createHash, createPublicKey, verify } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'
import { clock, inkOn, tile } from '../src/lib/tile.ts'
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8')
const dist = new URL('../dist/', import.meta.url)
const pages = readdirSync(dist, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html'))

test('logos are recolored by the same rules as in the app', () => {
  for (const [hex, style, bg, fg] of JSON.parse(read('tile-vectors.json'))) assert.deepEqual(tile(hex, style), [bg, fg], `${hex} ${style}`)
})
test('button text is readable (4.5:1) in every theme', () => {
  const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0)
  const accents = [...read('../src/data/site.ts').matchAll(/accent: '(#\w{6})'/g)].map((m) => m[1])
  assert.equal(accents.length, 9)
  for (const a of accents) { const [x, y] = [lum(a), lum(inkOn(a))].sort((p, q) => q - p); assert.ok((x + 0.05) / (y + 0.05) >= 4.5, a) }
})
test('times read like in Discord', () => { assert.equal(clock(302000), '5:02'); assert.equal(clock(-5), '0:00'); assert.equal(clock(3_723_000), '1:02:03') })
test('every internal link, anchor and file exists', () => {
  assert.equal(pages.length, 6)
  for (const page of pages) {
    const html = read(`../dist/${page}`), base = new URL(page.replace(/index\.html$/, ''), 'https://presync.fun/')
    const refs = [...html.matchAll(/\s(?:href|src|content)="([^"]+)"/g)].map((m) => m[1]).filter((u) => /^(\/|#|https:\/\/presync\.fun)/.test(u) && !/^#[\dA-F]{6}$/.test(u))
    refs.push(...[...html.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(', ').map((s) => s.split(' ')[0])), ...[...html.matchAll(/url\((\/[^)]+)\)/g)].map((m) => m[1]))
    assert.ok(refs.length > 10, page)
    for (const ref of refs) {
      const u = new URL(ref.replaceAll('&amp;', '&'), base), path = decodeURIComponent(u.pathname).slice(1), file = path === '' || path.endsWith('/') ? `${path}index.html` : path
      assert.ok(existsSync(new URL(file, dist)), `${page} points to ${ref}`)
      if (u.hash) assert.match(read(`../dist/${file}`), new RegExp(`\\sid="${u.hash.slice(1).replaceAll('.', '\\.')}"`), `${page} points to ${ref}`)
    }
  }
})
test('outside links only lead to Discord and to PreSync on GitHub', () => {
  const out = new Set(pages.flatMap((p) => [...read(`../dist/${p}`).matchAll(/<a[^>]+href="(https?:[^"]+)"/g)].map((m) => m[1])))
  const version = JSON.parse(read('../dist/update.json')).version, github = 'https://github.com/PreSyncApp/desktop'
  assert.deepEqual([...out].sort(), ['https://discord.com/developers/applications', 'https://discord.gg/presync', github, `${github}/issues/new/choose`, `${github}/releases`, `${github}/releases/download/v${version}/PreSync_${version}_x64-setup.exe`, `${github}/releases/latest`])
})
test('every page only runs its own scripts', () => {
  for (const page of pages) {
    const html = read(`../dist/${page}`), rule = html.indexOf(`http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self';`)
    assert.ok(rule > 0 && rule < html.search(/<(script|link|style)\b/), `${page} needs the rule before anything it covers`)
    for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) assert.match(tag, /\ssrc="\/|type="application\/ld\+json"/, `${page} has a script the rule blocks: ${tag}`)
    assert.doesNotMatch(html, /<[^>]+\son\w+="/, `${page} has an inline handler the rule blocks`)
  }
})
test('the intro greets arrivals only, and only on the home page', () => {
  const plays = ({ how = 'navigate', from = '', hash = '', calm = false }) => {
    const on = []
    runInNewContext(read('../public/intro.js'), { performance: { getEntriesByType: () => [{ type: how }] }, document: { referrer: from, documentElement: { classList: { add: (c) => on.push(c) } } }, location: { origin: 'https://presync.fun', hash }, matchMedia: () => ({ matches: calm }), addEventListener() {} })
    return on.includes('intro')
  }
  assert.ok(plays({}) && plays({ from: 'https://discord.com/' }) && plays({ how: 'reload', from: 'https://presync.fun/docs/' }))
  for (const visit of [{ from: 'https://presync.fun/docs/' }, { how: 'back_forward' }, { hash: '#faq' }, { calm: true }]) assert.ok(!plays(visit), JSON.stringify(visit))
  assert.deepEqual(pages.filter((p) => read(`../dist/${p}`).includes('/intro.js')), ['index.html'])
})
test('the checksum shown is the one of the installer served', () => {
  const href = `/download/${/releases\/download\/v[\d.]+\/([^"]+\.exe)"/.exec(read('../dist/index.html'))[1]}`
  assert.ok(read('../dist/index.html').includes(createHash('sha256').update(readFileSync(new URL(`.${href}`, dist))).digest('hex')))
})
test('installed copies are offered the installer served, with a signature they accept', () => {
  const feed = JSON.parse(read('../dist/update.json')), { url, signature } = feed.platforms['windows-x86_64']
  assert.ok(read('../dist/changelog/index.html').includes(`id="v${feed.version}"`)); assert.match(url, new RegExp(`^https://presync\\.fun/download/PreSync_${feed.version}_x64-setup\\.exe$`))
  const file = readFileSync(new URL(url.replace('https://presync.fun/', ''), dist))
  // The public key is the one in the app's tauri.conf.json. The format is minisign's: two letters, eight bytes of key number, then the key or the signature.
  const key = Buffer.from(Buffer.from('dW50cnVzdGVkIGNvbW1lbnQ6IG1pbmlzaWduIHB1YmxpYyBrZXk6IDlCQjA1M0VBRDcwQjc1REYKUldUZmRRdlg2bE93bXlOTFJ5Q0RFZE1UT0lESzhsaGRJL3I3bm9jcUhBQjRId1JUOWpRaVJ1Z0sK', 'base64').toString().split('\n')[1], 'base64'), sig = Buffer.from(Buffer.from(signature, 'base64').toString().split('\n')[1], 'base64')
  assert.deepEqual(sig.subarray(2, 10), key.subarray(2, 10))
  const spki = createPublicKey({ key: Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), key.subarray(10)]), format: 'der', type: 'spki' })
  assert.ok(verify(null, createHash('blake2b512').update(file).digest(), spki, sig.subarray(10)))
})
