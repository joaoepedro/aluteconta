import { site } from '@/config/site';
import { expect, test } from './base';

const CABECALHOS = {
  'content-security-policy': /default-src 'none'; script-src 'self';.*frame-ancestors 'none'/,
  'strict-transport-security': /max-age=31536000/,
  'x-content-type-options': /^nosniff$/,
  'x-frame-options': /^DENY$/,
  'referrer-policy': /^strict-origin-when-cross-origin$/,
  'permissions-policy': /camera=\(\).*geolocation=\(\).*microphone=\(\)/,
};

for (const caminho of ['/', '/privacidade', '/nao-existe', '/videos/eventos.mp4']) {
  test(`cabeçalhos de segurança em ${caminho}`, async ({ request }) => {
    const cabecalhos = (await request.get(caminho)).headers();
    for (const [nome, esperado] of Object.entries(CABECALHOS)) {
      expect(cabecalhos[nome], nome).toMatch(esperado);
    }
    expect(cabecalhos['content-security-policy']).not.toContain('unsafe');
  });
}

for (const [de, para] of [
  ['/sobre', '/#sobre'],
  ['/sobre-a-lu', '/#sobre'],
  ['/entrevistas', '/#servicos'],
  ['/eventos', '/#servicos'],
  ['/eventos/agenda', '/#servicos'],
  ['/para-marcas', '/#servicos'],
  ['/cafe-conexao', '/#cafe-conexao'],
  ['/contato', '/#contato'],
  ['/portal', '/'],
] as const) {
  test(`endereço antigo ${de}`, async ({ request }) => {
    for (const caminho of [de, `${de}/`]) {
      const resposta = await request.get(caminho, { maxRedirects: 0 });
      expect(resposta.status(), caminho).toBe(301);
      expect(resposta.headers().location, caminho).toBe(para);
    }
  });
}

test('todos os links e arquivos internos existem', async ({ page, request }) => {
  const caminhos = new Set<string>();
  const ancoras = new Set<string>();
  for (const pagina of ['/', '/privacidade', '/nao-existe']) {
    await page.goto(pagina);
    const enderecos = await page.evaluate(() =>
      [...document.querySelectorAll('[href], [src], [srcset]')].flatMap((el) => [
        el.getAttribute('href') ?? '',
        el.getAttribute('src') ?? '',
        ...(el.getAttribute('srcset') ?? '').split(',').map((s) => s.trim().split(' ')[0] ?? ''),
      ]),
    );
    for (const endereco of enderecos.filter(Boolean)) {
      const url = new URL(endereco, page.url());
      if (url.origin !== new URL(page.url()).origin) continue;
      caminhos.add(url.pathname);
      if (url.hash) ancoras.add(url.pathname + url.hash);
    }
  }
  for (const caminho of ['/sitemap.xml', '/robots.txt', site.seo.imagem.src]) caminhos.add(caminho);
  caminhos.delete('/nao-existe');
  for (const caminho of caminhos) {
    expect((await request.get(caminho)).status(), caminho).toBe(200);
  }
  for (const ancora of ancoras) {
    await page.goto(ancora);
    await expect(page.locator(new URL(page.url()).hash), ancora).toHaveCount(1);
  }
});

test('SEO: título, descrição, canônica, cartão e dados estruturados', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(site.seo.titulo);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('h1')).toHaveCount(1);
  const conteudo = (seletor: string, atributo = 'content') =>
    page.locator(seletor).getAttribute(atributo);
  expect(await conteudo('meta[name="description"]')).toBe(site.seo.descricao);
  expect(await conteudo('link[rel="canonical"]', 'href')).toBe(site.url);
  expect(await conteudo('meta[property="og:image"]')).toBe(site.url + site.seo.imagem.src);
  const dados = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? '',
  );
  expect(dados['@graph'][0]).toMatchObject({ '@type': 'Person', name: site.pessoa.nome });
});

test('links para fora abrem em nova aba sem vazar a origem', async ({ page }) => {
  await page.goto('/');
  const externos = await page.locator('a[href^="http"]').all();
  expect(externos.length).toBeGreaterThan(5);
  for (const link of externos) {
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAttribute('target', '_blank');
  }
});
