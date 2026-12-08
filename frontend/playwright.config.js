import { tmpdir } from 'node:os';
import path from 'node:path';
import { defineConfig } from '@playwright/test';

const url = 'http://127.0.0.1:4177';

export default defineConfig({
  testDir: './e2e',
  outputDir: path.join(tmpdir(), 'chroma-playwright-preview'),
  testMatch: '**/*.pw.js',
  expect: { timeout: 10000 },
  use: { baseURL: url, browserName: 'chromium', screenshot: 'off', video: 'off', trace: 'off' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4177 --strictPort --bypass-lock',
    url,
    reuseExistingServer: !process.env.CI,
  },
});
