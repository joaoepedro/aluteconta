/**
 * Se o site passar a ter formulário com servidor, analytics, pixels ou cookies, este texto precisa
 * mudar junto.
 */
export const privacidade = {
  tituloPagina: 'Política de privacidade | A Lú Te Conta!',
  descricao: 'Como o site A Lú Te Conta! trata os dados de quem visita a página e fala com a Lú.',
  titulo: { serifa: 'Política de', destaque: 'privacidade' },
  voltar: 'Voltar para o site',
  atualizacao: 'Atualizada em 15 de dezembro de 2026.',
  blocos: [
    {
      titulo: 'Em resumo',
      paragrafos: [
        'Este site não guarda o que você escreve, não tem cadastro e não usa cookies de rastreamento nem ferramentas de análise de visitas.',
      ],
    },
    {
      titulo: 'Quem é responsável',
      paragrafos: [
        'Luciene Moraes, a Lú, de Franca/SP, responsável pelo A Lú Te Conta! e por este site.',
      ],
    },
    {
      titulo: 'O que acontece quando você usa o formulário',
      paragrafos: [
        'Seu nome, o assunto e a mensagem são usados só para montar um texto, no seu próprio aparelho. Ao tocar em "Enviar pelo WhatsApp", esse texto é passado ao WhatsApp, que abre a conversa já preenchida. A Lú só recebe se você confirmar o envio lá.',
        'A partir daí, a conversa segue as regras do WhatsApp, que é da Meta. A Lú usa o seu contato apenas para responder e combinar o que você pediu.',
      ],
    },
    {
      titulo: 'Registros técnicos',
      paragrafos: [
        'O site fica hospedado na Cloudflare, que processa dados técnicos da visita, como o endereço IP e o tipo de navegador, para entregar a página e protegê-la de ataques.',
      ],
    },
    {
      titulo: 'Links para outros serviços',
      paragrafos: [
        'Os links para Instagram, YouTube e WhatsApp levam a serviços de outras empresas, que têm as próprias políticas de privacidade.',
      ],
    },
    {
      titulo: 'Seus direitos',
      paragrafos: [
        'Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para saber quais dados seus a Lú tem, corrigir ou apagar esses dados. É só pedir pelo WhatsApp:',
      ],
    },
  ],
} as const;
