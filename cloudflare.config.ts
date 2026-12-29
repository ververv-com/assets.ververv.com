import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'ververv-app-sites',
    entrypoint: './worker/index.ts',
    compatibilityDate: '2026-09-26',
    compatibilityFlags: ['nodejs_compat'],
    observability: { enabled: true },
    workersDev: false,
    previewUrls: false,
    domains: ['peviai.ververv.com'],
    assets: {
      htmlHandling: 'none',
      runWorkerFirst: true,
    },
    env: {
      ASSETS: { type: 'assets' },
    },
  },
});
