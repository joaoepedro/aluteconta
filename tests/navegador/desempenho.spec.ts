import { chromium, expect, test } from '@playwright/test';
import lighthouse from 'lighthouse';
import { contato } from '@/content/contato';
import { menu } from '@/content/menu';

const PORTA_CHROME = 9333;
const CATEGORIAS = ['performance', 'accessibility', 'best-practices', 'seo'];

/** Mediana de três medições: uma só varia demais. */
async function medir(url: string) {
  const navegador = await chromium.launch({
    channel: 'chrome',
    args: [`--remote-debugging-port=${PORTA_CHROME}`],
  });
  try {
    const medidas = [];
    for (let i = 0; i < 3; i++) {
      const resultado = await lighthouse(url, {
        port: PORTA_CHROME,
        onlyCategories: CATEGORIAS,
        logLevel: 'error',
      });
      if (!resultado) throw new Error('o Lighthouse não devolveu resultado');
      const { audits, categories } = resultado.lhr;
      const valor = (id: string) => audits[id]?.numericValue ?? NaN;
      medidas.push({
        notas: CATEGORIAS.map((c) => Math.round((categories[c]?.score ?? 0) * 100)),
        lcp: Math.round(valor('largest-contentful-paint')),
        fcp: Math.round(valor('first-contentful-paint')),
        tbt: Math.round(valor('total-blocking-time')),
        cls: Number(valor('cumulative-layout-shift').toFixed(4)),
        kb: Math.round(valor('total-byte-weight') / 1024),
        falhas: Object.values(audits)
          .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative')
          .map((a) => a.id),
      });
    }
    medidas.sort((a, b) => (a.notas[0] ?? 0) - (b.notas[0] ?? 0));
    const mediana = medidas[1];
    if (!mediana) throw new Error('sem medições');
    console.log(url, JSON.stringify(mediana));
    return mediana;
  } finally {
    await navegador.close();
  }
}

for (const caminho of ['/', '/privacidade']) {
  test(`Lighthouse no celular: ${caminho}`, async ({ baseURL }) => {
    const { notas, cls } = await medir(baseURL + caminho);
    for (const [i, nota] of notas.entries()) {
      expect(nota, CATEGORIAS[i]).toBeGreaterThanOrEqual(90);
    }
    expect(cls).toBeLessThan(0.1);
  });
}

// O Lighthouse calcula a rede lenta e, com servidor local, sai otimista. Aqui ela é limitada mesmo.
for (const [rede, kbps, atraso, limite] of [
  ['4G lento', 1638, 150, 2500],
  ['3G lento', 400, 400, 4000],
] as const) {
  test(`carregamento em ${rede}`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, viewport: { width: 412, height: 823 } });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: atraso,
      downloadThroughput: (kbps * 1024) / 8,
      uploadThroughput: (kbps * 1024) / 8,
    });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const videosAntesDoFim: string[] = [];
    let carregou = false;
    page.on('request', (pedido) => {
      if (!carregou && pedido.url().endsWith('.mp4')) videosAntesDoFim.push(pedido.url());
    });
    page.on('load', () => {
      carregou = true;
    });
    await page.addInitScript(() => {
      const medidas = { lcp: 0, cls: 0 };
      Object.assign(window, { medidas });
      new PerformanceObserver((lista) => {
        for (const entrada of lista.getEntries()) medidas.lcp = entrada.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((lista) => {
        for (const entrada of lista.getEntries()) {
          medidas.cls += (entrada as PerformanceEntry & { value: number }).value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/', { timeout: 120_000 });
    const { lcp, cls } = await page.evaluate(
      () => (window as unknown as { medidas: { lcp: number; cls: number } }).medidas,
    );
    const total = await page.evaluate(() => performance.now());
    console.log(rede, { lcp: Math.round(lcp), cls: cls.toFixed(4), total: Math.round(total) });
    expect(lcp).toBeGreaterThan(0);
    expect(lcp).toBeLessThan(limite);
    expect(cls).toBeLessThan(0.1);
    expect(videosAntesDoFim, 'vídeo disputando a rede com a página').toEqual([]);
    await page.close();
  });
}

test('resposta aos toques (INP) com processador 4x mais lento', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 780 } });
  await page.context().route(/wa\.me/, (rota) => rota.fulfill({ body: 'simulado' }));
  await (
    await page.context().newCDPSession(page)
  ).send('Emulation.setCPUThrottlingRate', {
    rate: 4,
  });
  await page.goto('/');
  await page.evaluate(() => {
    const tempos: number[] = [];
    Object.assign(window, { tempos });
    new PerformanceObserver((lista) => {
      for (const entrada of lista.getEntries()) tempos.push(entrada.duration);
    }).observe({ type: 'event', durationThreshold: 16, buffered: true } as PerformanceObserverInit);
    window.scrollTo({ top: 900, behavior: 'instant' });
  });
  await page.getByRole('button', { name: menu.abrir }).click();
  await page.locator('#menu-celular').getByRole('link', { name: 'Contato' }).click();
  await page.getByRole('button', { name: contato.botao }).click();
  await page.locator('#f-nome').pressSequentially('Maria Souza');
  await page.locator('#f-msg').pressSequentially('Quero saber mais sobre o evento.');
  await page.waitForTimeout(500);
  const pior = await page.evaluate(() =>
    Math.max(0, ...(window as unknown as { tempos: number[] }).tempos),
  );
  console.log('pior interação:', pior, 'ms');
  expect(pior).toBeLessThan(200);
  await page.close();
});
