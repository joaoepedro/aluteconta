/** Contatos, redes sociais e dados de SEO. É o único lugar onde eles aparecem. */
export const site = {
  nome: 'A Lú Te Conta!',
  url: 'https://aluteconta.com.br',
  idioma: 'pt-BR',
  corTema: '#fffaf3',

  pessoa: {
    nome: 'Luciene Moraes',
    apelido: 'Lú',
    profissao: 'Comunicadora, apresentadora e colunista social',
  },
  local: { cidade: 'Franca', estado: 'SP', pais: 'BR' },

  seo: {
    titulo: 'A Lú Te Conta! | Luciene Moraes, comunicadora em Franca',
    descricao:
      'Entrevistas, cobertura de eventos, telão digital e Café Conexão. Conheça o trabalho da Lú e peça uma proposta pelo WhatsApp.',
    imagem: {
      src: '/og/padrao.jpg',
      largura: 1200,
      altura: 630,
      alt: 'A Lú sorrindo com o microfone do A Lú Te Conta!',
    },
  },

  contato: {
    /** Só números, com 55 e DDD: recebe as mensagens do formulário. */
    whatsapp: '5516994156972',
    whatsappVisivel: '(16) 99415-6972',
  },
  redes: {
    instagram: {
      url: 'https://www.instagram.com/colunistalucienemoraes',
      usuario: '@colunistalucienemoraes',
    },
    youtube: { url: 'https://www.youtube.com/@aluteconta' },
  },
  autoria: { nome: 'jotap.', url: 'https://odevjp.vercel.app/' },
} as const;
