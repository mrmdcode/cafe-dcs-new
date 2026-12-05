import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The production build goes into the Laravel app's public folder, under /app/.
// Laravel serves dist's index.html for the cafe pages (/{username}, /{username}/menu, ...)
// and nginx serves the hashed files in /app/assets/ directly.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/app/' : '/',
  build: {
    outDir: '../src/public/app',
    emptyOutDir: true,
  },
  server: {
    host: true,
    allowedHosts: ['res.asrarnahan.ir'],
  },
}))
