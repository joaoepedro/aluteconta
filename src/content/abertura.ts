import type { LinkInterno, TituloDuplo } from './tipos';

export const abertura: {
  saudacao: string;
  titulo: TituloDuplo;
  botaoPrincipal: LinkInterno;
  botaoSecundario: LinkInterno;
  rolar: LinkInterno;
} = {
  saudacao: 'Oi, eu sou a Lú!',
  titulo: { serifa: 'O que acontece por aqui,', destaque: 'a Lú te conta!' },
  botaoPrincipal: { texto: 'Conheça meu trabalho', href: '#servicos' },
  botaoSecundario: { texto: 'Fale com a Lú', href: '#contato' },
  rolar: { texto: 'Rolar para ver o trabalho da Lú', href: '#servicos' },
};
