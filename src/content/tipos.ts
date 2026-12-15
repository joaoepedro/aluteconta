/** Título em duas fontes: começa em serifa e termina em destaque (negrito colorido). */
export type TituloDuplo = { serifa: string; destaque: string };

/** Âncoras das seções da página. */
type Ancora = '#inicio' | '#servicos' | '#cafe-conexao' | '#sobre' | '#momentos' | '#contato';

export type LinkInterno = { texto: string; href: Ancora };

/** Assuntos do formulário. Alguns botões da página já deixam um deles escolhido. */
export type Assunto = 'entrevista' | 'cobertura' | 'telao' | 'cafe-conexao' | 'outro';
