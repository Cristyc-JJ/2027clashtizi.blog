import fs from 'node:fs'
import path from 'node:path'

const HOST = '2027clashtizi.blog'
const KEY = '23738a685e0541f09676b206efc39d25'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const SITEMAP_PATH = path.join(process.cwd(), 'docs', '.vitepress', 'dist', 'sitemap.xml')

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('sitemap.xml not found. Run `npm run docs:build` first.')
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())

if (urlList.length === 0) {
  console.error('No URLs found in sitemap.xml')
  process.exit(1)
}

const keyRes = await fetch(KEY_LOCATION)
const keyText = keyRes.ok ? (await keyRes.text()).trim() : ''
console.log(`KEY_CHECK status=${keyRes.status} match=${keyText === KEY}`)

if (!keyRes.ok || keyText !== KEY) {
  console.error(`Live key file is not ready yet at ${KEY_LOCATION}. Wait for deployment to finish, then re-run this script.`)
  process.exit(2)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})

const body = await res.text()
console.log(`INDEXNOW_SUBMIT status=${res.status} count=${urlList.length} body=${body || '(empty)'}`)
