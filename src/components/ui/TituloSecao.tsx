import type { TituloDuplo } from '@/content/tipos';

type Props = {
  titulo: TituloDuplo;
  /** Cor e tamanho da segunda parte. */
  classeDestaque?: string;
  className?: string;
};

/** H2 das seções, com a assinatura visual do site: serifa + destaque. */
export function TituloSecao({
  titulo,
  classeDestaque = 'text-laranja-texto text-[0.78em]',
  className = '',
}: Props) {
  return (
    <h2 className={`text-5xl leading-[1.02] sm:text-6xl ${className}`}>
      <span className="serifa">{titulo.serifa}</span>{' '}
      <span className={`destaque ${classeDestaque}`}>{titulo.destaque}</span>
    </h2>
  );
}
