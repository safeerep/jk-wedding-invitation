/**
 * Guestbook API — stores wishes in a JSON file on disk.
 *
 *   GET  /api/wishes  → Wish[] (newest first)
 *   POST /api/wishes  { name, message } → Wish (201)
 *
 * Used by the Vite dev/preview servers (see vite.config.ts) and by the production server (server/index.ts).
 * No dependencies; written with erasable TS only so Node can run it directly.
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { randomUUID } from 'node:crypto'
import path from 'node:path'

export type Wish = { id: string; name: string; message: string; createdAt: string }

export const NAME_MAX = 100
export const MESSAGE_MAX = 2000
const BODY_MAX_BYTES = 16 * 1024

export const WISHES_FILE = path.resolve(process.env.WISHES_FILE ?? path.join(import.meta.dirname, '..', 'data', 'wishes.json'))

async function readWishes(): Promise<Wish[]> {
    try {
        const data: unknown = JSON.parse(await readFile(WISHES_FILE, 'utf8'))
        return Array.isArray(data) ? (data as Wish[]) : []
    } catch (err) {
        if ((err as NodeJS.ErrnoException).code === 'ENOENT') return []
        throw err
    }
}

// Writes are chained so two guests posting at the same moment can't overwrite each other.
let writeQueue: Promise<unknown> = Promise.resolve()

function addWish(wish: Wish): Promise<void> {
    const task = writeQueue.then(async () => {
        const wishes = await readWishes()
        wishes.unshift(wish)
        await mkdir(path.dirname(WISHES_FILE), { recursive: true })
        // Write to a temp file then rename, so a crash mid-write never leaves a corrupt/empty file.
        const tmp = `${WISHES_FILE}.${process.pid}.tmp`
        await writeFile(tmp, JSON.stringify(wishes, null, 2) + '\n', 'utf8')
        await rename(tmp, WISHES_FILE)
    })
    writeQueue = task.catch(() => {})
    return task
}

function readBody(req: IncomingMessage): Promise<string> {
    return new Promise((resolve, reject) => {
        let size = 0
        const chunks: Buffer[] = []
        req.on('data', (chunk: Buffer) => {
            size += chunk.length
            if (size > BODY_MAX_BYTES) {
                reject(new Error('Body too large'))
                req.destroy()
                return
            }
            chunks.push(chunk)
        })
        req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
        req.on('error', reject)
    })
}

function send(res: ServerResponse, status: number, body: unknown) {
    res.statusCode = status
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify(body))
}

/** Connect-style middleware: handles /api/wishes, passes everything else to `next`. */
export async function wishesMiddleware(req: IncomingMessage, res: ServerResponse, next: () => void) {
    const url = (req.url ?? '').split('?')[0]
    if (url !== '/api/wishes') return next()

    try {
        if (req.method === 'GET') return send(res, 200, await readWishes())

        if (req.method === 'POST') {
            let payload: { name?: unknown; message?: unknown }
            try {
                payload = JSON.parse(await readBody(req))
            } catch {
                return send(res, 400, { error: 'Invalid request' })
            }
            const name = typeof payload.name === 'string' ? payload.name.trim() : ''
            const message = typeof payload.message === 'string' ? payload.message.trim() : ''
            if (!name || !message) return send(res, 400, { error: 'Name and message are required' })
            if (name.length > NAME_MAX || message.length > MESSAGE_MAX) return send(res, 400, { error: 'Too long' })

            const wish: Wish = { id: randomUUID(), name, message, createdAt: new Date().toISOString() }
            await addWish(wish)
            return send(res, 201, wish)
        }

        res.setHeader('Allow', 'GET, POST')
        return send(res, 405, { error: 'Method not allowed' })
    } catch (err) {
        console.error('[wishes]', err)
        return send(res, 500, { error: 'Could not save wishes' })
    }
}
