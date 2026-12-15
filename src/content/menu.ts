import type { LinkInterno } from './tipos';

export const menu: {
  rotulo: string;
  abrir: string;
  fechar: string;
  itens: LinkInterno[];
  botao: LinkInterno;
} = {
  rotulo: 'Menu principal',
  abrir: 'Abrir menu',
  fechar: 'Fechar menu',
  /** "Início" aparece na lista do celular e no rodapé; no desktop, o logo faz esse papel. */
  itens: [
    { texto: 'Início', href: '#inicio' },
    { texto: 'O que eu faço', href: '#servicos' },
    { texto: 'Café Conexão', href: '#cafe-conexao' },
    { texto: 'Sobre', href: '#sobre' },
    { texto: 'Momentos', href: '#momentos' },
    { texto: 'Contato', href: '#contato' },
  ],
  botao: { texto: 'Fale comigo', href: '#contato' },
};
