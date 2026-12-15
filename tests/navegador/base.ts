import { test as original, expect, type Page } from '@playwright/test';

export const LARGURAS = [320, 375, 390, 768, 1024, 1440, 1920] as const;
export const PAGINAS = ['/', '/privacidade', '/nao-existe'] as const;

type Vigia = {
  /** Endereços de fora que a página tentou abrir. Nenhum chega a sair: o teste responde no lugar. */
  externos: string[];
};

/**
 * Todo teste falha se houver erro ou aviso no console (a CSP avisa por ali), exceção no JavaScript
 * ou pedido a outro site que não seja o WhatsApp.
 */
export const test = original.extend<{ vigia: Vigia }>({
  vigia: [
    async ({ context }, usar) => {
      const externos: string[] = [];
      const problemas: string[] = [];
      context.on('console', (mensagem) => {
        if (!['error', 'warning'].includes(mensagem.type())) return;
        // O navegador registra a própria página 404 como erro; aqui ela é esperada.
        const { url } = mensagem.location();
        if (/\/nao-existe(#.*)?$/.test(url)) return;
        problemas.push(`${mensagem.text()} (${url})`);
      });
      context.on('weberror', (erro) => problemas.push(String(erro.error())));
      await context.route(
        (url) => url.hostname !== '127.0.0.1',
        (rota) => {
          externos.push(rota.request().url());
          return rota.fulfill({ contentType: 'text/html', body: '<title>simulado</title>' });
        },
      );
      await usar({ externos });
      const alheios = externos.filter((url) => new URL(url).hostname !== 'wa.me');
      expect(problemas, 'erros no console').toEqual([]);
      expect(alheios, 'pedidos a outros sites').toEqual([]);
    },
    { auto: true },
  ],
});

/** Desce a página inteira, para os blocos que aparecem ao rolar e as fotos tardias carregarem. */
export async function percorrer(page: Page) {
  await page.evaluate(async () => {
    const passo = window.innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += passo) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((pronto) => setTimeout(pronto, 80));
    }
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
  });
}

export { expect };
