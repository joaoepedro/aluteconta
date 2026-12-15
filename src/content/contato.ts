import type { Assunto, TituloDuplo } from './tipos';

export const contato: {
  titulo: TituloDuplo;
  texto: string;
  frase: { antesDoNome: string; antesDoAssunto: string };
  nome: { rotulo: string; dica: string };
  assunto: { rotulo: string; opcoes: Record<Assunto, string> };
  mensagem: { rotulo: string; opcional: string; dica: string };
  botao: string;
  aviso: string;
  privacidade: { texto: string; link: string };
  /** {limite} e {atual} são trocados pelos números. */
  erros: { nome: string; nomeLongo: string; mensagemLonga: string };
  /** Aparece no lugar do formulário quando o navegador está sem JavaScript. */
  semJavascript: { texto: string; botao: string };
  /** Complementos lidos só pelo leitor de tela nos links de contato. */
  noWhatsapp: string;
  noInstagram: string;
} = {
  titulo: { serifa: 'Sua empresa pode fazer parte', destaque: 'dessa história' },
  texto: 'Conheça nossas soluções e solicite uma proposta.',
  /** A mesma frase aparece no formulário e na mensagem que vai para o WhatsApp. */
  frase: { antesDoNome: 'Oi, Lú! Meu nome é', antesDoAssunto: 'e eu quero conversar sobre' },
  nome: { rotulo: 'Seu nome', dica: 'seu nome' },
  assunto: {
    rotulo: 'Assunto',
    opcoes: {
      entrevista: 'uma entrevista',
      cobertura: 'a cobertura de um evento',
      telao: 'o telão digital',
      'cafe-conexao': 'o Café Conexão',
      outro: 'outro assunto',
    },
  },
  mensagem: {
    rotulo: 'Quer contar mais alguma coisa?',
    opcional: '(opcional)',
    dica: 'Data, local, ideia…',
  },
  botao: 'Enviar pelo WhatsApp',
  aviso: 'Abre o WhatsApp da Lú com a sua mensagem já escrita.',
  privacidade: { texto: 'Este site não guarda os seus dados.', link: 'Política de privacidade' },
  erros: {
    nome: 'Escreva o seu nome, com pelo menos 2 letras.',
    nomeLongo: 'Esse nome é longo demais. Pode usar só o primeiro e o último.',
    mensagemLonga: 'A mensagem pode ter até {limite} caracteres. A sua tem {atual}.',
  },
  semJavascript: {
    texto: 'Fale direto com a Lú pelo WhatsApp e conte o que você está planejando.',
    botao: 'Abrir o WhatsApp',
  },
  noWhatsapp: 'no WhatsApp',
  noInstagram: 'no Instagram',
};

/** Mensagem do botão flutuante e do número de telefone. */
export const mensagemPadrao = 'Olá, Lú! Vim pelo site.';
