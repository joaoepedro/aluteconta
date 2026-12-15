import type { LinkInterno } from './tipos';

export const naoEncontrada = {
  tituloPagina: 'Página não encontrada | A Lú Te Conta!',
  sobretitulo: 'essa a Lú não contou',
  titulo: { serifa: 'Página', destaque: 'não encontrada' },
  texto: 'O endereço pode ter mudado ou ter sido digitado errado.',
  botao: 'Ir para o início',
  contato: { texto: 'Fale com a Lú', href: '#contato' } satisfies LinkInterno,
} as const;
