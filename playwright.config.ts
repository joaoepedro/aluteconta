import { defineConfig } from '@playwright/test';

const PORTA = 8788;

/**
 * Testes no navegador, sobre o build servido como na Cloudflare. Rode `npm run build` antes.
 * Usam o Google Chrome instalado na máquina, para não baixar outro navegador.
 */
export default defineConfig({
  testDir: 'tests/navegador',
  fullyParallel: true,
  workers: 4,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORTA}`,
    channel: 'chrome',
    locale: 'pt-BR',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'navegador', testIgnore: ['desempenho.spec.ts', 'links-externos.spec.ts'] },
    { name: 'links', testMatch: 'links-externos.spec.ts' },
    { name: 'desempenho', testMatch: 'desempenho.spec.ts', workers: 1, timeout: 600_000 },
  ],
  webServer: {
    command: `node node_modules/wrangler/bin/wrangler.js dev --port ${PORTA} --ip 127.0.0.1`,
    url: `http://127.0.0.1:${PORTA}/`,
    env: { WRANGLER_SEND_METRICS: 'false', WRANGLER_HIDE_BANNER: 'true', CI: '1' },
    timeout: 60_000,
  },
});
