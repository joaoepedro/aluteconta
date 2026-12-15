import type { ReactNode } from 'react';
import { geral } from '@/content/geral';

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Para links só com ícone. O aviso de nova aba é acrescentado sozinho. */
  rotulo?: string;
};

/** Link para fora do site: nova aba, sem vazar a origem, com aviso para leitores de tela. */
export function LinkExterno({ href, children, className, rotulo }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={rotulo && `${rotulo} ${geral.abreEmNovaAba}`}
    >
      {children}
      {!rotulo && <span className="sr-only"> {geral.abreEmNovaAba}</span>}
    </a>
  );
}
