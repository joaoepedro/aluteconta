/**
 * Símbolo da logo do Café Conexão: duas folhas e um grão. Dentro de um bloco com `data-revelar`, as
 * partes se formam uma depois da outra (estilo em globals.css).
 */
export function SimboloCafe({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="120 80 780 1080" aria-hidden="true" className={`simbolo-cafe ${className}`}>
      <path className="fill-folha" d="M176 385C80 690 210 1010 500 1150C510 880 440 620 176 385Z" />
      <path
        className="fill-caramelo"
        d="M871 432C925 700 790 990 500 1150C490 880 620 610 871 432Z"
      />
      <g className="fill-creme">
        <ellipse cx="524" cy="222" rx="96" ry="134" transform="rotate(-30 524 222)" />
        <path
          className="fill-none stroke-verde-escuro"
          strokeWidth="25"
          d="M461 100C455 210 600 230 586 346"
        />
      </g>
    </svg>
  );
}
