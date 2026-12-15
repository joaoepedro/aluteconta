import AxeBuilder from '@axe-core/playwright';
import { contato } from '@/content/contato';
import { geral } from '@/content/geral';
import { menu } from '@/content/menu';
import { naoEncontrada } from '@/content/nao-encontrada';
import { expect, PAGINAS, percorrer, test } from './base';

const REGRAS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const width of [390, 1440]) {
  test.describe(`acessibilidade em ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });

    for (const pagina of PAGINAS) {
      test(`axe em ${pagina}`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(pagina);
        await percorrer(page);
        const { violations } = await new AxeBuilder({ page }).withTags(REGRAS).analyze();
        expect(violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.length}`)).toEqual([]);
      });
    }

    test('axe com erro no formulário', async ({ page }) => {
      // Sem isto, o contraste pode ser medido com o bloco ainda surgindo na tela.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/');
      await percorrer(page);
      await page.getByRole('button', { name: contato.botao }).click();
      const { violations } = await new AxeBuilder({ page }).withTags(REGRAS).analyze();
      expect(violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  });
}

test('teclado: pular para o conteúdo e fechar o menu com Esc', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: geral.pularParaConteudo })).toBeFocused();
  await page.getByRole('button', { name: menu.abrir }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#menu-celular')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu-celular')).toBeHidden();
  await expect(page.getByRole('button', { name: menu.abrir })).toBeFocused();
});

test.describe('vídeos', () => {
  test('são baixados inteiros antes de tocar, por causa do Safari', async ({ page }) => {
    await page.goto('/');
    const video = page.locator('#inicio video');
    await expect(video).toHaveAttribute('src', /^blob:/);
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
      .toBeGreaterThan(0);
  });

  test('enquanto o vídeo não chega, fica a capa', async ({ page }) => {
    await page.route('**/*.mp4', () => {}); // a rede nunca responde
    await page.goto('/');
    await page.waitForTimeout(1000);
    await expect(page.locator('#inicio video')).not.toHaveAttribute('src');
    await expect(page.locator('#inicio video')).toHaveCSS('opacity', '0');
  });

  const tocando = () =>
    [...document.querySelectorAll('video')].filter((v) => v.currentSrc && !v.paused).length;

  test('o botão pausa e retoma todos', async ({ page }) => {
    await page.goto('/');
    await expect.poll(() => page.evaluate(tocando)).toBe(1);
    await page.getByRole('button', { name: geral.pausarVideos }).first().click();
    expect(await page.evaluate(tocando)).toBe(0);
    await percorrer(page); // nenhum outro começa enquanto estiver pausado
    expect(await page.evaluate(tocando)).toBe(0);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.getByRole('button', { name: geral.tocarVideos }).first().click();
    await expect.poll(() => page.evaluate(tocando)).toBe(1);
  });

  test('com "reduzir movimento", nada toca e não há botão', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await percorrer(page);
    expect(await page.evaluate(tocando)).toBe(0);
    await expect(page.getByRole('button', { name: geral.pausarVideos })).toHaveCount(0);
  });
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('todo o conteúdo aparece e o contato tem alternativa', async ({ page }) => {
    await page.goto('/');
    for (const { href } of menu.itens) {
      const titulo = page.locator(`${href} :is(h1, h2)`).first();
      await expect(titulo).toBeVisible();
      await expect(titulo).toHaveCSS('opacity', '1');
    }
    for (const bloco of await page.locator('[data-revelar]').all()) {
      await expect(bloco).toHaveCSS('opacity', '1');
    }
    await expect(page.locator('#form-contato')).toBeHidden();
    await expect(page.getByRole('link', { name: contato.semJavascript.botao })).toBeVisible();
  });
});

test('página 404 responde 404 e leva ao início', async ({ page }) => {
  const resposta = await page.goto('/nao-existe');
  expect(resposta?.status()).toBe(404);
  await page.getByRole('link', { name: naoEncontrada.botao }).click();
  await expect(page).toHaveURL('/');
  await expect(page.locator('#inicio')).toBeVisible();
});
