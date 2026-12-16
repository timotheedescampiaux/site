const { defineConfig, devices } = require('@playwright/test');
const baseURL = 'http://127.0.0.1:8080';

module.exports = defineConfig({
  testDir: __dirname,
  timeout: 90000,
  forbidOnly: !!process.env.CI,
  use: { baseURL, trace: 'off', locale: 'fr-FR' },
  webServer: {
    command: 'node ../../scripts/serve.js',
    url: baseURL + '/landing/',
    reuseExistingServer: !process.env.CI
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 860 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } }
  ]
});
