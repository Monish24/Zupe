import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  use: {
    baseURL: 'http://127.0.0.1:8090',
    viewport: { width: 1920, height: 969 },
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  webServer: [
    { command: 'node tests/fake-server.mjs', port: 3090, reuseExistingServer: false },
    {
      command: 'npx vite --host 127.0.0.1 --port 8090 --strictPort',
      port: 8090,
      env: { ZUPE_SERVER: 'http://127.0.0.1:3090' },
      reuseExistingServer: false,
    },
  ],
})
