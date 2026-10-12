// Local viewer for the system-design-101 guides.
// Serves the SPA plus a small JSON API built from data/categories and data/guides.
// Port is fixed at 2102; if it is busy, stop the old owner instead of picking another port.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const PORT = 2102
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CATEGORIES_DIR = path.join(ROOT, 'data/categories')
const GUIDES_DIR = path.join(ROOT, 'data/guides')
// Vietnamese translations (same file names); a missing file falls back to the English original
const VI_CATEGORIES_DIR = path.join(ROOT, 'data-vi/categories')
const VI_GUIDES_DIR = path.join(ROOT, 'data-vi/guides')
const INDEX_HTML = path.join(ROOT, 'viewer/index.html')

// Pick the Vietnamese translation when requested and available, else the English original
function resolveFile(dir, viDir, file, lang) {
  const viFile = path.join(viDir, file)
  if (lang === 'vi' && fs.existsSync(viFile)) return viFile
  return path.join(dir, file)
}

// Read every markdown file in a directory into { id, data, content }
function readDir(dir, viDir, lang) {
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const { data, content } = matter(fs.readFileSync(resolveFile(dir, viDir, f, lang), 'utf8'))
      return { id: f.replace(/\.md$/, ''), data, content }
    })
}

// Build the sidebar index: categories sorted by `sort`, each with its guides (newest first)
function buildIndex(lang) {
  const guides = readDir(GUIDES_DIR, VI_GUIDES_DIR, lang)
    .filter(g => !g.data.draft)
    .map(g => ({
      id: g.id,
      title: g.data.title,
      description: g.data.description || '',
      createdAt: g.data.createdAt || '',
      categories: g.data.categories || [],
    }))
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))

  const categories = readDir(CATEGORIES_DIR, VI_CATEGORIES_DIR, lang)
    .map(c => ({ id: c.id, title: c.data.title, description: c.data.description || '', sort: c.data.sort ?? 0 }))
    .sort((a, b) => a.sort - b.sort)
    .map(c => ({ ...c, guides: guides.filter(g => g.categories.includes(c.id)).map(g => g.id) }))

  return { categories, guides }
}

// Only allow plain slug ids so requests cannot escape the data directories
const SAFE_ID = /^[a-z0-9-]+$/i

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(body))
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  const p = url.pathname
  // ?lang=en serves the English originals; anything else (the default) serves Vietnamese
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'vi'

  if (p === '/api/index') return sendJson(res, 200, buildIndex(lang))

  const m = p.match(/^\/api\/(guide|category)\/([^/]+)$/)
  if (m) {
    const [, kind, id] = m
    if (!SAFE_ID.test(id)) return sendJson(res, 400, { error: 'id không hợp lệ' })
    const [dir, viDir] = kind === 'guide' ? [GUIDES_DIR, VI_GUIDES_DIR] : [CATEGORIES_DIR, VI_CATEGORIES_DIR]
    const file = resolveFile(dir, viDir, `${id}.md`, lang)
    if (!fs.existsSync(file)) return sendJson(res, 404, { error: 'không tìm thấy' })
    const { data, content } = matter(fs.readFileSync(file, 'utf8'))
    return sendJson(res, 200, { id, data, content })
  }

  // Everything else is the single-page app (routing is hash-based on the client)
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  fs.createReadStream(INDEX_HTML).pipe(res)
})

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} đang được dùng. Hãy dừng tiến trình đang chiếm port: lsof -i :${PORT}`)
    process.exit(1)
  }
  throw err
})

server.listen(PORT, () => console.log(`System Design 101 viewer: http://localhost:${PORT}`))
