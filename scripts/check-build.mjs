import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const dist = new URL('../docs/.vitepress/dist/', import.meta.url)
const base = '/bson-desk-site/'
const pages = [
  'index', 'features', 'download', 'guide/index', 'guide/install',
  'guide/connections', 'guide/query', 'guide/editing', 'guide/import-export',
  'guide/shortcuts', 'security', 'privacy', 'changelog', 'contributing', 'roadmap',
]

for (const [prefix, lang] of [['', 'en-US'], ['zh/', 'zh-CN']]) {
  const locale = new RegExp(`<html\\b[^>]*\\blang="${lang}"`)
  for (const page of pages) {
    const path = `${prefix}${page}.html`
    const file = new URL(path, dist)
    assert.ok(existsSync(file), `Missing built page: ${path}`)
    const html = readFileSync(file, 'utf8')
    assert.match(html, locale, `Wrong locale: ${path}`)
  }

  const home = readFileSync(new URL(`${prefix}index.html`, dist), 'utf8')
  assert.ok(home.includes(`src="${base}images/workbench.png"`), `Missing screenshot: ${prefix}index`)
  assert.ok(home.includes(`href="${base}${prefix}download.html"`), `Missing download link: ${prefix}index`)

  const download = readFileSync(new URL(`${prefix}download.html`, dist), 'utf8')
  assert.ok(download.includes('href="https://github.com/woodens/bson-desk/releases"'), 'Missing official releases index')
  assert.ok(download.includes(`href="${base}${prefix}guide/install.html"`), 'Missing installation guide')
}

const screenshot = readFileSync(new URL('images/workbench.png', dist))
assert.equal(screenshot.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
assert.equal(screenshot.readUInt32BE(16), 1280)
assert.equal(screenshot.readUInt32BE(20), 720)
assert.ok(existsSync(new URL('images/brand-mark.svg', dist)), 'Missing brand mark')
console.log('Verified all 30 localized pages, download links, and product assets.')
