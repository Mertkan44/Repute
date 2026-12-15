import { defineConfig } from '@playwright/test'

const baseURL = process.env.TEST_URL || 'http://127.0.0.1:3194'
export default defineConfig({
  testDir: 'tests',
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  use: { baseURL, reducedMotion: 'reduce', trace: 'retain-on-failure' },
  webServer: process.env.TEST_URL ? undefined : {
    command: 'npm run start -- -H 127.0.0.1 -p 3194',
    url: baseURL,
    reuseExistingServer: false,
  },
})
