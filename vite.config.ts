import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { rollupOptions: { input: { home: resolve(__dirname, 'index.html'), privacy: resolve(__dirname, 'politica-de-privacidade/index.html'), terms: resolve(__dirname, 'termos-de-servico/index.html') } } },
})

