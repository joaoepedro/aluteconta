import imagens from '@/lib/imagens.gerado.json';

export type NomeFoto = keyof typeof imagens;

type Props = {
  nome: NomeFoto;
  alt: string;
  /** Largura ocupada na tela, para o navegador escolher o arquivo certo. */
  sizes: string;
  className?: string;
  /** Só para o que aparece na primeira tela. O resto carrega sob demanda. */
  prioridade?: boolean;
  /** Outra foto para telas a partir de 768px. */
  nomeTelaLarga?: NomeFoto;
};

const formatos = ['avif', 'webp'] as const;

function srcSet(nome: NomeFoto, formato: (typeof formatos)[number]) {
  return imagens[nome].larguras.map((l) => `/imagens/${nome}-${l}.${formato} ${l}w`).join(', ');
}

/** Foto em AVIF e WebP, com largura e altura definidas. Gere os arquivos com `npm run imagens`. */
export function Foto({ nome, alt, sizes, className, prioridade, nomeTelaLarga }: Props) {
  const { largura, altura, larguras } = imagens[nome];
  return (
    // Só a <img> participa do layout: sem isso, as <source> contam como itens num flex com gap.
    <picture className="contents [&>source]:hidden">
      {nomeTelaLarga &&
        formatos.map((formato) => (
          <source
            key={`larga-${formato}`}
            media="(min-width: 768px)"
            type={`image/${formato}`}
            srcSet={srcSet(nomeTelaLarga, formato)}
            sizes={sizes}
            width={imagens[nomeTelaLarga].largura}
            height={imagens[nomeTelaLarga].altura}
          />
        ))}
      <source type="image/avif" srcSet={srcSet(nome, 'avif')} sizes={sizes} />
      {/* O next/image não serve aqui: sem servidor, ele não gera tamanhos nem formatos. */}
      <img
        src={`/imagens/${nome}-${larguras.at(-1)}.webp`}
        srcSet={srcSet(nome, 'webp')}
        sizes={sizes}
        alt={alt}
        width={largura}
        height={altura}
        loading={prioridade ? 'eager' : 'lazy'}
        fetchPriority={prioridade ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
