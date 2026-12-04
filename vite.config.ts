import react from '@vitejs/plugin-react'
import { defineConfig, type Connect, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { GET, POST } from './api/wishes.ts'

// On Vercel, api/wishes.ts runs as a Vercel Function. Locally, this serves the same handler
// during `npm run dev` / `npm run preview` (saving to data/wishes.json), so no separate server is needed.
const wishesApi: Connect.NextHandleFunction = async (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/wishes') return next()
    try {
        let response: Response
        if (req.method === 'GET') {
            response = await GET()
        } else if (req.method === 'POST') {
            const chunks: Buffer[] = []
            for await (const chunk of req) chunks.push(chunk as Buffer)
            response = await POST(new Request('http://localhost/api/wishes', { method: 'POST', body: Buffer.concat(chunks) }))
        } else {
            response = new Response(null, { status: 405, headers: { Allow: 'GET, POST' } })
        }
        res.statusCode = response.status
        response.headers.forEach((value, key) => res.setHeader(key, value))
        res.end(Buffer.from(await response.arrayBuffer()))
    } catch (err) {
        next(err)
    }
}

const localWishesApi = (): Plugin => ({
    name: 'local-wishes-api',
    configureServer: (server) => void server.middlewares.use(wishesApi),
    configurePreviewServer: (server) => void server.middlewares.use(wishesApi),
})

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss(), localWishesApi()],
    // Don't reload the page every time a wish is written to disk.
    server: { watch: { ignored: ['**/data/**'] } },
})
