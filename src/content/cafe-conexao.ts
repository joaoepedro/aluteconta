import type { Assunto, LinkInterno, TituloDuplo } from './tipos';

type Beneficio = { icone: 'loja' | 'pessoas' | 'vendas'; titulo: string; texto: string };

export const cafeConexao: {
  altLogo: string;
  sobretitulo: string;
  titulo: TituloDuplo;
  frase: string;
  paragrafos: string[];
  /** Uma frase para cada parte do símbolo: folha verde, folha caramelo e grão. */
  manifesto: [string, string, string];
  anfitriao: { titulo: string; texto: string };
  beneficios: Beneficio[];
  botao: LinkInterno & { assunto: Assunto };
} = {
  altLogo: 'Logo do Café Conexão',
  sobretitulo: 'meu projeto',
  titulo: { serifa: 'Café', destaque: 'Conexão' },
  frase: 'Experiências que conectam pessoas e negócios.',
  paragrafos: [
    'Idealizado por Luciene Moraes, o Café Conexão realiza encontros e experiências em estabelecimentos parceiros, valorizando o espaço, fortalecendo marcas e apresentando produtos e serviços.',
    'Para a empresa, é a chance de ser conhecida de perto por quem pode virar cliente.',
  ],
  manifesto: ['Sua empresa recebe.', 'As pessoas se conectam.', 'Sua marca ganha visibilidade.'],
  anfitriao: {
    titulo: 'Seja nosso parceiro anfitrião!',
    texto:
      'Receba uma edição do Café Conexão no seu estabelecimento e transforme seu espaço em um ambiente de experiências, relacionamento e oportunidades comerciais.',
  },
  beneficios: [
    {
      icone: 'loja',
      titulo: 'Fortalecimento da marca',
      texto: 'Apresente seu estabelecimento, produtos e serviços.',
    },
    {
      icone: 'pessoas',
      titulo: 'Novas conexões',
      texto: 'Receba pessoas, amplie relacionamentos e aproxime potenciais clientes.',
    },
    {
      icone: 'vendas',
      titulo: 'Oportunidades de vendas',
      texto: 'Apresente suas soluções e estimule novas oportunidades comerciais.',
    },
  ],
  botao: { texto: 'Quero ser anfitrião', href: '#contato', assunto: 'cafe-conexao' },
};
