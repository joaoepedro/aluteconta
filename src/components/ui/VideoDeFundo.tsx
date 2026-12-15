'use client';

import { useEffect, useRef, useState } from 'react';
import { videos } from '@/lib/videos';

type Props = {
  src: string;
  /** Arquivo menor, em pé, para telas com menos de 768px. */
  srcCelular?: string;
  /** Quanto do vídeo precisa estar visível para tocar (0 a 1). */
  visivel?: number;
  className?: string;
};

/**
 * Vídeo curto, sem som e em loop, por cima de uma foto de capa. Só é baixado depois da página e
 * quando aparece na tela; pausa ao sair ou pelo BotaoPausa. Com "reduzir movimento" ou economia de
 * dados, fica a capa.
 */
export function VideoDeFundo({ src, srcCelular, visivel = 0, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const conexao = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!video || conexao?.saveData) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // O React não escreve o atributo "muted", e sem ele o navegador bloqueia o início sozinho.
    video.muted = true;
    let naTela = false;
    const atualizar = () => {
      if (!naTela || videos.ler().pausado) {
        video.pause();
        return;
      }
      if (!video.src) {
        const larga = matchMedia('(min-width: 768px)').matches;
        video.src = larga ? src : (srcCelular ?? src);
      }
      video.play().catch(() => {});
    };
    const observador = new IntersectionObserver(
      ([entrada]) => {
        naTela = Boolean(entrada?.isIntersecting);
        atualizar();
      },
      { threshold: visivel },
    );
    const cancelar = videos.assinar(atualizar);
    const iniciar = () => observador.observe(video);
    if (document.readyState === 'complete') iniciar();
    else window.addEventListener('load', iniciar, { once: true });

    return () => {
      window.removeEventListener('load', iniciar);
      observador.disconnect();
      cancelar();
    };
  }, [src, srcCelular, visivel]);

  return (
    <video
      ref={ref}
      onPlaying={() => {
        setTocando(true);
        videos.marcarAtivo();
      }}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${tocando ? '' : 'opacity-0'} ${className}`}
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
