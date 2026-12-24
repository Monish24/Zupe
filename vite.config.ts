import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue2'

// The Zupe server. The browser only ever talks to this website's address, and
// these paths are passed on to the server, so the login cookie just works.
const server = process.env.ZUPE_SERVER || 'http://127.0.0.1:3000'
const proxy = Object.fromEntries(['/api', '/auth', '/lib'].map((path) => [path, server]))

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 8080, proxy },
  preview: { port: 8080, proxy },
})
