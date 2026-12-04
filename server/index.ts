/**
 * Production server: serves the built site from dist/ and the guestbook API.
 *
 *   npm run build && npm start       (PORT defaults to 3000)
 *
 * Wishes are saved to data/wishes.json (override with WISHES_FILE), so this must run on a host
 * with a persistent disk (a VPS, Render/Railway with a volume, etc.), not a static host.
 */
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import path from 'node:path'
import { WISHES_FILE, wishesMiddleware } from './wishesApi.ts'

const DIST = path.resolve(import.meta.dirname, '..', 'dist')
const PORT = Number(process.env.PORT ?? 3000)

const MIME: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.mp3': 'audio/mpeg',
    '.woff2': 'font/woff2',
}

async function serveStatic(urlPath: string, res: import('node:http').ServerResponse) {
    let file = path.join(DIST, path.normalize(decodeURIComponent(urlPath)))
    if (!file.startsWith(DIST)) {
        res.statusCode = 403
        return res.end()
    }
    let info = await stat(file).catch(() => null)
    if (info?.isDirectory()) {
        file = path.join(file, 'index.html')
        info = await stat(file).catch(() => null)
    }
    if (!info) {
        // Single-page app: unknown paths fall back to index.html
        file = path.join(DIST, 'index.html')
        info = await stat(file)
    }
    const ext = path.extname(file)
    res.setHeader('Content-Type', MIME[ext] ?? 'application/octet-stream')
    res.setHeader('Content-Length', info.size)
    if (file.includes(`${path.sep}assets${path.sep}index-`)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    createReadStream(file).pipe(res)
}

createServer((req, res) => {
    void wishesMiddleware(req, res, () => {
        serveStatic((req.url ?? '/').split('?')[0], res).catch((err) => {
            console.error(err)
            res.statusCode = 500
            res.end()
        })
    })
}).listen(PORT, () => {
    console.log(`Invitation running at http://localhost:${PORT}`)
    console.log(`Wishes are stored in ${WISHES_FILE}`)
})
