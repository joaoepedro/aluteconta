import { contato } from '@/content/contato';
import type { Assunto } from '@/content/tipos';

/** Limites dos campos. O da mensagem mantém o link do WhatsApp num tamanho que todos aceitam. */
export const LIMITES = { nomeMinimo: 2, nome: 80, mensagem: 1000 } as const;

export type Campo = 'nome' | 'mensagem';
export type Erros = Partial<Record<Campo, string>>;
export type DadosContato = { nome: string; assunto: Assunto; mensagem: string };

type Resultado = { ok: true; dados: DadosContato } | { ok: false; erros: Erros };

// Caracteres invisíveis de controle e os que invertem a direção do texto, usados para disfarçar
// conteúdo. A quebra de linha (\n) fica de fora, e os emojis não são afetados.
const INVISIVEIS = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g;

const limpar = (valor: unknown) =>
  (typeof valor === 'string' ? valor : '').replace(/\r\n?/g, '\n').replace(INVISIVEIS, ' ');

const limparNome = (valor: unknown) => limpar(valor).replace(/\s+/g, ' ').trim();
const limparMensagem = (valor: unknown) =>
  limpar(valor)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const ehAssunto = (valor: unknown): valor is Assunto =>
  typeof valor === 'string' && Object.hasOwn(contato.assunto.opcoes, valor);

/** Limpa e confere os campos do formulário. Devolve os dados prontos ou um erro por campo. */
export function validar(bruto: { nome: unknown; assunto: unknown; mensagem: unknown }): Resultado {
  const nome = limparNome(bruto.nome);
  const mensagem = limparMensagem(bruto.mensagem);
  const erros: Erros = {};

  // precisa de letras: "12" ou "..." não é nome
  if (nome.length < LIMITES.nomeMinimo || !/\p{L}/u.test(nome)) erros.nome = contato.erros.nome;
  else if (nome.length > LIMITES.nome) erros.nome = contato.erros.nomeLongo;
  if (mensagem.length > LIMITES.mensagem) {
    erros.mensagem = contato.erros.mensagemLonga
      .replace('{limite}', String(LIMITES.mensagem))
      .replace('{atual}', String(mensagem.length));
  }
  if (Object.keys(erros).length > 0) return { ok: false, erros };

  // O seletor só oferece assuntos válidos; um valor adulterado cai em "outro assunto".
  const assunto = ehAssunto(bruto.assunto) ? bruto.assunto : 'outro';
  return { ok: true, dados: { nome, assunto, mensagem } };
}
