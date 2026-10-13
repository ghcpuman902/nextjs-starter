import { defineConfig, devices } from '@playwright/test'

// One Chrome: system Chrome via channel 'chrome'. Never install bundled chromium.
export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://localhost:3000' },
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'iPhone', use: { ...devices['iPhone 17'] } },
  ],
})
