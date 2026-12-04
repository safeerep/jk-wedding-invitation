import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { wishesMiddleware } from './server/wishesApi.ts'

// Serves /api/wishes (saved to data/wishes.json) during `npm run dev` and `npm run preview`.
const wishesApi = (): Plugin => ({
    name: 'wishes-api',
    configureServer: (server) => void server.middlewares.use(wishesMiddleware),
    configurePreviewServer: (server) => void server.middlewares.use(wishesMiddleware),
})

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss(), wishesApi()],
    // Don't reload the page every time a wish is written to disk.
    server: { watch: { ignored: ['**/data/**'] } },
})
