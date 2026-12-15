import type { TituloDuplo } from './tipos';

export const sobre: {
  sobretitulo: string;
  titulo: TituloDuplo;
  paragrafos: string[];
  altFoto: string;
  etiquetaFoto: string;
  /** Os quatro itens numerados abaixo do texto. */
  trajetoria: { titulo: string; texto: string }[];
} = {
  sobretitulo: 'Sobre mim',
  titulo: { serifa: 'Luciene Moraes.', destaque: 'Mas pode me chamar de Lú.' },
  paragrafos: [
    'Formada em Educação Física, dediquei grande parte da minha trajetória à educação. Como educadora, desenvolvi diversos projetos de inclusão social por meio do esporte e da dança, sempre acreditando que o conhecimento compartilhado transforma vidas.',
    'Foi na paixão pela comunicação que encontrei uma nova forma de expressar minhas ideias e inspirar pessoas. Hoje, levo esse propósito às redes sociais com o A Lú Te Conta! e aos encontros do Café Conexão, contando as histórias de quem empreende, cria e transforma Franca e região.',
  ],
  altFoto: 'A Lú em pé, sorrindo, de roupa azul-clara e colar de pérolas',
  etiquetaFoto: 'prazer!',
  trajetoria: [
    {
      titulo: 'Educação e projetos sociais',
      texto:
        'Formada em Educação Física, atuou no ensino e em projetos de inclusão, esporte e dança.',
    },
    {
      titulo: 'Colunista no Franca Hoje',
      texto: 'Coluna sobre saúde, negócios e estilo de vida no jornal da cidade.',
    },
    {
      titulo: 'A Lú Te Conta!',
      texto: 'Entrevistas, coberturas e divulgação de marcas no Instagram e no YouTube.',
    },
    {
      titulo: 'Café Conexão',
      texto: 'Projeto próprio de encontros sobre saúde, bem-estar e qualidade de vida.',
    },
  ],
};
