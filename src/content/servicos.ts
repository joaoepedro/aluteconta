import type { Assunto, TituloDuplo } from './tipos';

type Midia =
  | { tipo: 'video'; nome: 'entrevistas' | 'eventos'; rotulo: string }
  | { tipo: 'telao'; frase: string; selo: string };

export type Servico = {
  /** Assunto que o link do serviço deixa escolhido no formulário. */
  assunto: Assunto;
  nome: string;
  chamada: string;
  texto: string;
  inclui: string[];
  midia: Midia;
};

export const servicos: {
  sobretitulo: string;
  titulo: TituloDuplo;
  texto: string;
  link: string;
  lista: Servico[];
} = {
  sobretitulo: 'o que eu faço',
  titulo: { serifa: 'Sua história,', destaque: 'bem contada' },
  texto:
    'Para pessoas, empresas e instituições que querem ser vistas e lembradas em Franca e região.',
  link: 'Pedir uma proposta',
  lista: [
    {
      assunto: 'entrevista',
      nome: 'Entrevistas',
      chamada: 'Sua trajetória contada por você',
      texto:
        'Uma boa conversa sobre o seu trabalho, publicada no Instagram e no YouTube do A Lú Te Conta!',
      inclui: [
        'Roteiro e condução da conversa',
        'Gravação e edição',
        'Publicação nos canais da Lú',
      ],
      midia: { tipo: 'video', nome: 'entrevistas', rotulo: 'Trechos de entrevistas da Lú' },
    },
    {
      assunto: 'cobertura',
      nome: 'Cobertura de eventos',
      chamada: 'Seu evento visto também por quem não foi',
      texto:
        'Inaugurações, lançamentos, festas, premiações e eventos corporativos. A Lú vai até lá, entrevista quem faz acontecer e mostra o melhor do dia.',
      inclui: ['Fotos e vídeos curtos', 'Entrevistas no local', 'Stories e publicações'],
      midia: { tipo: 'video', nome: 'eventos', rotulo: 'Trechos de eventos cobertos pela Lú' },
    },
    {
      assunto: 'telao',
      nome: 'Telão digital',
      chamada: 'Sua marca no telão de Franca',
      texto:
        'Um vídeo comercial da sua empresa em um telão digital em ponto estratégico da cidade, com produção completa do A Lú Te Conta!',
      inclui: [
        'Vídeo de até 15 segundos',
        'Cerca de 136 inserções por dia',
        'Criação, gravação e edição incluídas',
      ],
      midia: { tipo: 'telao', frase: 'Sua marca aqui', selo: '15s' },
    },
  ],
};
