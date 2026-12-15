import { test, expect } from '@playwright/test';
import { site } from '@/config/site';

// Precisa de internet. Abre só a conversa vazia do WhatsApp: nada é enviado.
for (const url of [
  `https://wa.me/${site.contato.whatsapp}`,
  site.redes.instagram.url,
  site.redes.youtube.url,
  site.autoria.url,
]) {
  test(`responde: ${url}`, async ({ request }) => {
    const resposta = await request.get(url, { timeout: 25_000 });
    expect(resposta.status()).toBe(200);
  });
}
