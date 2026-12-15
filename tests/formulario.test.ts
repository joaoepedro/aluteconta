import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LIMITES, validar } from '@/lib/formulario';
import { linkWhatsapp, montarMensagem } from '@/lib/whatsapp';

const base = { nome: 'Maria Souza', assunto: 'telao', mensagem: '' };

function aceitar(campos: Partial<Record<keyof typeof base, unknown>>) {
  const resultado = validar({ ...base, ...campos });
  assert.ok(resultado.ok, 'deveria aceitar');
  return resultado.dados;
}
function recusar(campos: Partial<Record<keyof typeof base, unknown>>) {
  const resultado = validar({ ...base, ...campos });
  assert.ok(!resultado.ok, 'deveria recusar');
  return resultado.erros;
}

test('a mensagem é igual à do site antigo', () => {
  assert.equal(
    montarMensagem(aceitar({ mensagem: 'Loja no centro.' })),
    'Oi, Lú! Meu nome é Maria Souza e eu quero conversar sobre o telão digital.\n\nLoja no centro.',
  );
  assert.equal(
    montarMensagem(aceitar({})),
    'Oi, Lú! Meu nome é Maria Souza e eu quero conversar sobre o telão digital.',
  );
});

test('recusa nome vazio, só com espaços, curto ou sem letras', () => {
  for (const nome of ['', '   ', 'a', ' a ', '12', '...', null, undefined, 42]) {
    assert.ok(recusar({ nome }).nome, `nome: ${String(nome)}`);
  }
});

test('aceita nomes com acento, hífen, apóstrofo e outros alfabetos', () => {
  for (const nome of ['Lú', 'João D’Ávila', "Ana-Clara D'Arc", '李雷']) {
    assert.equal(aceitar({ nome }).nome, nome);
  }
});

test('respeita os limites de tamanho', () => {
  aceitar({ nome: 'a'.repeat(LIMITES.nome), mensagem: 'a'.repeat(LIMITES.mensagem) });
  assert.ok(recusar({ nome: 'a'.repeat(LIMITES.nome + 1) }).nome);
  const { mensagem } = recusar({ mensagem: 'a'.repeat(LIMITES.mensagem + 1) });
  assert.match(mensagem ?? '', /1000.*1001/);
});

test('limpa espaços e caracteres invisíveis, e preserva linhas e emojis', () => {
  const dados = aceitar({
    nome: '  Maria\n\tSouza\u0000 ',
    mensagem: '  a\r\nb\n\n\n\nc\u202E 👩‍💻 ',
  });
  assert.equal(dados.nome, 'Maria Souza');
  assert.equal(dados.mensagem, 'a\nb\n\nc  👩‍💻');
});

test('assunto adulterado vira "outro assunto"', () => {
  for (const assunto of ['xyz', 'toString', '__proto__', null]) {
    assert.equal(aceitar({ assunto }).assunto, 'outro');
  }
});

test('o texto não consegue alterar o endereço do WhatsApp', () => {
  const texto = 'a&phone=999#x?text=y <b>%00';
  const url = new URL(linkWhatsapp(texto));
  assert.equal(url.origin + url.pathname, 'https://wa.me/5516994156972');
  assert.deepEqual([...url.searchParams], [['text', texto]]);
  assert.equal(url.hash, '');
});
