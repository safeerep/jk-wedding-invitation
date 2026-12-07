/**
 * Guestbook API — a Vercel Function at /api/wishes. All wishes live in ONE JSON file:
 *
 *   • On Vercel:  `wishes.json` in Vercel Blob (needs BLOB_READ_WRITE_TOKEN, added automatically
 *                 when you connect a Blob store to the project). Vercel's own disk is read-only,
 *                 so a file inside the repo can't be written there.
 *   • Locally:    data/wishes.json in the project (used by `npm run dev`, see vite.config.ts).
 *
 *   GET  /api/wishes                       → Wish[] (newest first)
 *   POST /api/wishes  { name, message }    → Wish (201)
 */
import { BlobNotFoundError, BlobPreconditionFailedError, get, head, put } from '@vercel/blob'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'

export type Wish = { id: string; name: string; message: string; createdAt: string }

const NAME_MAX = 100
const MESSAGE_MAX = 2000
const BODY_MAX_CHARS = 16 * 1024

const BLOB_PATH = 'wishes.json'
const LOCAL_FILE = path.join(process.cwd(), 'data', 'wishes.json')
const blobEnabled = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN)

/* ---------------------------- storage --------------------------------- */

type Snapshot = { wishes: Wish[]; etag: string | null }

async function load(): Promise<Snapshot> {
    if (blobEnabled()) {
        // The ETag must come from the Blob metadata API (head), the same source `put({ ifMatch })`
        // checks against. The HTTP `etag` header on the download can be formatted differently,
        // which made every update fail its precondition. head() runs BEFORE the download, so if
        // the file changes in between, our ifMatch is stale and the write safely retries.
        let etag: string
        try {
            etag = (await head(BLOB_PATH)).etag
        } catch (err) {
            if (err instanceof BlobNotFoundError) return { wishes: [], etag: null }
            throw err
        }
        // useCache: false → always the latest file, never a stale CDN copy
        const res = await get(BLOB_PATH, { access: 'private', useCache: false })
        if (!res || res.statusCode !== 200 || !res.stream) throw new Error('wishes.json exists but could not be read')
        const data: unknown = JSON.parse(await new Response(res.stream).text())
        return { wishes: Array.isArray(data) ? data : [], etag }
    }
    try {
        const data: unknown = JSON.parse(await readFile(LOCAL_FILE, 'utf8'))
        return { wishes: Array.isArray(data) ? data : [], etag: null }
    } catch (err) {
        if ((err as NodeJS.ErrnoException).code === 'ENOENT') return { wishes: [], etag: null }
        throw err
    }
}

let localQueue: Promise<unknown> = Promise.resolve()

async function addWish(wish: Wish) {
    if (blobEnabled()) {
        // Optimistic concurrency: only overwrite if nobody else saved in between (ETag matches);
        // otherwise re-read and try again. Two guests posting together can never lose a wish.
        for (let attempt = 0; attempt < 8; attempt++) {
            const { wishes, etag } = await load()
            try {
                await put(BLOB_PATH, JSON.stringify([wish, ...wishes], null, 2), {
                    access: 'private',
                    contentType: 'application/json',
                    addRandomSuffix: false,
                    cacheControlMaxAge: 60,
                    // First wish ever: create only if still missing. Afterwards: overwrite only our version.
                    ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
                })
                return
            } catch (err) {
                const conflict = err instanceof BlobPreconditionFailedError || (!etag && /exist/i.test(String(err)))
                if (!conflict) throw err
                await new Promise((r) => setTimeout(r, 50 + Math.random() * 150 * (attempt + 1)))
            }
        }
        throw new Error('Too many concurrent writes, gave up')
    }

    if (process.env.VERCEL) {
        throw new Error('No Blob store connected: add one in Vercel → Storage → Blob, then redeploy.')
    }
    // Local file: serialize writes, and write-then-rename so the file is never half-written.
    const task = localQueue.then(async () => {
        const { wishes } = await load()
        await mkdir(path.dirname(LOCAL_FILE), { recursive: true })
        const tmp = `${LOCAL_FILE}.${process.pid}.tmp`
        await writeFile(tmp, JSON.stringify([wish, ...wishes], null, 2) + '\n', 'utf8')
        await rename(tmp, LOCAL_FILE)
    })
    localQueue = task.catch(() => {})
    return task
}

/* ---------------------------- handlers -------------------------------- */

const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    })

export async function GET(): Promise<Response> {
    try {
        return json((await load()).wishes)
    } catch (err) {
        console.error('[wishes] read failed', err)
        return json({ error: 'Could not load wishes' }, 500)
    }
}

export async function POST(request: Request): Promise<Response> {
    let payload: { name?: unknown; message?: unknown }
    try {
        const text = await request.text()
        if (text.length > BODY_MAX_CHARS) return json({ error: 'Too long' }, 413)
        payload = JSON.parse(text)
    } catch {
        return json({ error: 'Invalid request' }, 400)
    }
    const name = typeof payload?.name === 'string' ? payload.name.trim() : ''
    const message = typeof payload?.message === 'string' ? payload.message.trim() : ''
    if (!name || !message) return json({ error: 'Name and message are required' }, 400)
    if (name.length > NAME_MAX || message.length > MESSAGE_MAX) return json({ error: 'Too long' }, 400)

    const wish: Wish = { id: randomUUID(), name, message, createdAt: new Date().toISOString() }
    try {
        await addWish(wish)
        return json(wish, 201)
    } catch (err) {
        console.error('[wishes] save failed', err)
        return json({ error: 'Could not save your wish' }, 500)
    }
}
