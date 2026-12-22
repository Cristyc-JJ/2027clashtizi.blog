import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const docsDir = path.join(root, 'docs')
const distDir = path.join(docsDir, '.vitepress', 'dist')

function walk(dir, ext) {
  const out = []
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'node_modules' || entry.name === 'pagefind') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full, ext))
    else if (full.endsWith(ext)) out.push(full)
  }
  return out
}

function stripFrontmatterAndCode(md) {
  let text = md.replace(/^---[\s\S]*?---\s*/, '')
  text = text.replace(/```[\s\S]*?```/g, '')
  text = text.replace(/`[^`]*`/g, '')
  text = text.replace(/<[^>]+>/g, ' ')
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  return text
}

function countChineseChars(text) {
  const matches = text.match(/[\u4e00-\u9fff]/g)
  return matches ? matches.length : 0
}

const mdFiles = walk(docsDir, '.md')
const titleMap = new Map()
const descMissing = []
const h1Issues = []
const wordCounts = []

for (const f of mdFiles) {
  const raw = fs.readFileSync(f, 'utf8')
  const rel = path.relative(docsDir, f).replace(/\\/g, '/')
  const fmMatch = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)
  const fm = fmMatch ? fmMatch[1] : ''
  const titleMatch = fm.match(/^title:\s*(.+)$/m)
  const descMatch = fm.match(/^description:\s*(.+)$/m)
  const title = titleMatch ? titleMatch[1].trim() : ''
  const desc = descMatch ? descMatch[1].trim() : ''

  if (title) {
    titleMap.set(title, [...(titleMap.get(title) || []), rel])
  } else {
    titleMap.set(`__MISSING__${rel}`, [rel])
  }
  if (!desc) descMissing.push(rel)

  const body = raw.replace(/^---[\s\S]*?---\s*/, '').replace(/```[\s\S]*?```/g, '')
  const h1s = body.match(/^#\s+.+$/gm) || []
  if (rel !== 'index.md' && h1s.length !== 1) {
    h1Issues.push({ file: rel, h1Count: h1s.length })
  }

  const cnCount = countChineseChars(stripFrontmatterAndCode(raw))
  wordCounts.push({ file: rel, title, cnChars: cnCount })
}

const dupTitles = [...titleMap.entries()].filter(([k, v]) => !k.startsWith('__MISSING__') && v.length > 1)
const htmlFiles = walk(distDir, '.html')

let missingCanonical = 0
let missingAlt = 0
let jsonLdCount = 0
for (const h of htmlFiles) {
  const html = fs.readFileSync(h, 'utf8')
  if (!/rel="canonical"/.test(html)) missingCanonical++
  const imgs = html.match(/<img\b[^>]*>/gi) || []
  for (const img of imgs) {
    if (!/\balt="[^"]+"/i.test(img)) missingAlt++
  }
  const scripts = html.match(/type="application\/ld\+json"/gi) || []
  jsonLdCount += scripts.length
}

const summary = {
  mdCount: mdFiles.length,
  htmlCount: htmlFiles.length,
  duplicateTitles: dupTitles,
  missingDescriptions: descMissing,
  h1Issues,
  missingCanonical,
  missingAlt,
  jsonLdBlocks: jsonLdCount,
  articlesOver5000Cn: wordCounts.filter((w) => w.cnChars >= 5000).length,
}

console.log(JSON.stringify({ summary, top20: wordCounts.sort((a, b) => b.cnChars - a.cnChars).slice(0, 20) }, null, 2))
if (process.argv.includes('--json-out')) {
  const outPath = path.join(root, 'reports', 'audit-snapshot.json')
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, JSON.stringify({ summary, wordCounts }, null, 2), 'utf8')
}
