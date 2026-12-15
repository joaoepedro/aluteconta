import type { Page } from '@playwright/test';
import { contato } from '@/content/contato';
import { servicos } from '@/content/servicos';
import { LIMITES } from '@/lib/formulario';
import { linkWhatsapp, montarMensagem } from '@/lib/whatsapp';
import { expect, test } from './base';

const nome = (page: Page) => page.getByLabel(contato.nome.rotulo, { exact: true });
const mensagem = (page: Page) => page.getByLabel(contato.mensagem.rotulo);
const enviar = (page: Page) => page.getByRole('button', { name: contato.botao }).click();

test.beforeEach(async ({ page }) => {
  await page.goto('/#contato');
});

test('envio válido abre uma aba com a mensagem certa', async ({ page, context, vigia }) => {
  await nome(page).fill('Maria & José Souza');
  await page.locator('#f-assunto').selectOption('telao');
  await mensagem(page).fill('Dia 20 às 19h?\nNo centro #1 🎉');
  const novaAba = context.waitForEvent('page');
  await enviar(page);
  await (await novaAba).waitForLoadState();
  expect(context.pages()).toHaveLength(2);
  expect(vigia.externos).toEqual([
    linkWhatsapp(
      montarMensagem({
        nome: 'Maria & José Souza',
        assunto: 'telao',
        mensagem: 'Dia 20 às 19h?\nNo centro #1 🎉',
      }),
    ),
  ]);
  expect(await page.evaluate(() => location.hash)).toBe('#contato');
});

for (const [caso, valor] of [
  ['vazio', ''],
  ['só espaços', '    '],
  ['uma letra', 'A'],
  ['só números', '123456'],
] as const) {
  test(`nome ${caso}: mostra o erro e não envia`, async ({ page, context }) => {
    await nome(page).fill(valor);
    await enviar(page);
    await expect(page.locator('#erro-nome')).toHaveText(contato.erros.nome);
    await expect(nome(page)).toBeFocused();
    await expect(nome(page)).toHaveAttribute('aria-invalid', 'true');
    expect(context.pages()).toHaveLength(1);
    await nome(page).fill('Ana');
    await expect(page.locator('#erro-nome')).toBeEmpty();
  });
}

test('nome longo demais: mostra o erro e não envia', async ({ page, context }) => {
  await nome(page).fill('a'.repeat(LIMITES.nome + 1));
  await enviar(page);
  await expect(page.locator('#erro-nome')).toHaveText(contato.erros.nomeLongo);
  expect(context.pages()).toHaveLength(1);
});

test('mensagem gigante: mostra o erro e não envia', async ({ page, context }) => {
  await nome(page).fill('Ana');
  await mensagem(page).fill('a'.repeat(100_000));
  await enviar(page);
  await expect(page.locator('#erro-mensagem')).toContainText(String(LIMITES.mensagem));
  await expect(mensagem(page)).toBeFocused();
  expect(context.pages()).toHaveLength(1);
});

test('código no texto vai como texto, sem rodar', async ({ page, context, vigia }) => {
  const ataque = '<img src=x onerror=alert(1)>&text=outro';
  await nome(page).fill('Ana');
  await mensagem(page).fill(ataque);
  const novaAba = context.waitForEvent('page');
  await enviar(page);
  await (await novaAba).waitForLoadState();
  const url = new URL(vigia.externos[0] ?? '');
  expect(url.searchParams.getAll('text')).toHaveLength(1);
  expect(url.searchParams.get('text')).toContain(ataque);
});

test('com pop-up bloqueado, abre o WhatsApp na mesma aba', async ({ page, vigia }) => {
  await page.evaluate(() => {
    window.open = () => null;
  });
  await nome(page).fill('Ana');
  await enviar(page);
  await page.waitForURL(/wa\.me/);
  expect(vigia.externos).toHaveLength(1);
});

test('o link de cada serviço já deixa o assunto escolhido', async ({ page }) => {
  for (const [i, servico] of servicos.lista.entries()) {
    await page.getByRole('link', { name: servicos.link }).nth(i).click();
    await expect(page.locator('#f-assunto')).toHaveValue(servico.assunto);
  }
});
