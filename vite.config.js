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
  build: { outDir: '../backend/public', emptyOutDir: true },
})
