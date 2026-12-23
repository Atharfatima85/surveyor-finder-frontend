import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// mobile/ is a separate project in the same repository.
const mobile = fileURLToPath(new URL('./mobile', import.meta.url)).replaceAll('\\', '/')

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: { entries: ['index.html'] },
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://localhost:3003' },
    watch: { ignored: [`${mobile}/**`] },
  },
  // The backend serves the website, except on Vercel, where it is a project of its own (vercel.json).
  build: { outDir: process.env.VERCEL ? 'dist' : '../backend/public', emptyOutDir: true },
})
