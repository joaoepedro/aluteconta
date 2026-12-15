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
    titulo: 'Lú Moraes | A Lú Te Conta! — Comunicadora em Franca',
    descricao:
      'Luciene Moraes, a Lú: comunicadora e apresentadora em Franca/SP. Entrevistas, cobertura de eventos, divulgação em telão digital e o projeto Café Conexão.',
    imagem: { src: '/og/padrao.jpg', largura: 1200, altura: 630, alt: 'Logo do A Lú Te Conta!' },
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
