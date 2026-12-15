import { menu } from '@/content/menu';
import { expect, LARGURAS, PAGINAS, percorrer, test } from './base';

/** Procura rolagem lateral, texto cortado e textos ou botões uns sobre os outros. */
function inspecionar() {
  const problemas: string[] = [];
  const largura = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > largura) problemas.push('rolagem lateral');

  // textos só para leitor de tela ficam recortados por inteiro (classe sr-only)
  const soLeitorDeTela = (el: Element) => {
    for (let pai: Element | null = el; pai; pai = pai.parentElement) {
      if (getComputedStyle(pai).clipPath === 'inset(50%)') return true;
    }
    return false;
  };
  const ignorado = (el: Element) =>
    Boolean(el.closest('[aria-hidden="true"], [hidden], option, script, noscript')) ||
    !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ||
    soLeitorDeTela(el);
  const fixo = (el: Element) => {
    for (let pai: Element | null = el; pai; pai = pai.parentElement) {
      if (getComputedStyle(pai).position === 'fixed') return true;
    }
    return false;
  };

  const textos: { el: Element; nome: string; r: DOMRect }[] = [];
  const andador = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (andador.nextNode()) {
    const no = andador.currentNode;
    const el = no.parentElement;
    if (!el || !no.textContent?.trim() || ignorado(el)) continue;
    const faixa = document.createRange();
    faixa.selectNodeContents(no);
    for (const r of faixa.getClientRects()) {
      if (r.width < 2) continue;
      const nome = no.textContent.trim().slice(0, 40);
      if (r.left < -1 || r.right > largura + 1) problemas.push(`fora da tela: ${nome}`);
      for (let pai: Element | null = el; pai && pai !== document.body; pai = pai.parentElement) {
        if (getComputedStyle(pai).overflowX === 'visible') continue;
        const caixa = pai.getBoundingClientRect();
        if (r.left < caixa.left - 1 || r.right > caixa.right + 1 || r.bottom > caixa.bottom + 4) {
          problemas.push(`cortado: ${nome}`);
        }
      }
      if (!fixo(el)) textos.push({ el, nome, r });
    }
  }

  for (const el of document.querySelectorAll('a, button, input, select, textarea')) {
    const r = el.getBoundingClientRect();
    if (ignorado(el) || r.width === 0) continue;
    if (r.left < -1 || r.right > largura + 1) {
      problemas.push(`fora da tela: ${el.tagName} ${el.textContent?.slice(0, 40)}`);
    }
  }

  // A altura é reduzida porque a caixa do texto é maior do que as letras.
  const miolo = (r: DOMRect) => ({
    topo: r.top + r.height * 0.25,
    base: r.bottom - r.height * 0.25,
  });
  for (const [i, a] of textos.entries()) {
    for (const b of textos.slice(i + 1)) {
      if (a.el === b.el) continue;
      const [ma, mb] = [miolo(a.r), miolo(b.r)];
      const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const y = Math.min(ma.base, mb.base) - Math.max(ma.topo, mb.topo);
      if (x > 2 && y > 2) problemas.push(`sobrepostos: "${a.nome}" e "${b.nome}"`);
    }
  }
  return problemas;
}

for (const width of LARGURAS) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: width < 768 ? 780 : 900 } });

    for (const pagina of PAGINAS) {
      test(`nada cortado nem sobreposto em ${pagina}`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(pagina);
        await percorrer(page);
        expect(await page.evaluate(inspecionar)).toEqual([]);
      });
    }

    test('todas as fotos carregam', async ({ page }) => {
      await page.goto('/');
      await percorrer(page);
      const quebradas = await page.evaluate(() =>
        [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.src),
      );
      expect(quebradas).toEqual([]);
    });

    test('o menu leva a cada seção', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/');
      const cabecalho = page.locator('[data-cabecalho]');
      for (const { texto, href } of menu.itens) {
        if (width >= 1024 && href === '#inicio') continue; // no desktop, é o logo
        await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
        if (width < 1024) await page.getByRole('button', { name: menu.abrir }).click();
        await cabecalho.getByRole('link', { name: texto, exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`${href}$`));
        await expect
          .poll(() =>
            page.locator(href).evaluate((el) => {
              const fim = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
              const { top } = el.getBoundingClientRect();
              return (top >= -1 && top <= 110) || (fim && top < window.innerHeight);
            }),
          )
          .toBe(true);
        if (width < 1024) await expect(page.locator('#menu-celular')).toBeHidden();
      }
    });

    test('o botão do WhatsApp não cobre os créditos do rodapé', async ({ page }) => {
      await page.goto('/');
      await percorrer(page);
      await page.evaluate(() =>
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
      );
      const creditos = await page.locator('footer a').last().boundingBox();
      const botao = await page.locator('a.fixed').boundingBox();
      if (!creditos || !botao) throw new Error('elemento não encontrado');
      const separados =
        creditos.x + creditos.width <= botao.x || creditos.y + creditos.height <= botao.y;
      expect(separados).toBe(true);
    });
  });
}
