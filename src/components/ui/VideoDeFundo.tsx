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
 *
 * O arquivo é baixado inteiro antes de tocar: a Cloudflare não entrega arquivos estáticos em partes,
 * e o Safari pode se recusar a tocar um vídeo servido assim.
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
    let baixando = false;
    let endereco = '';
    const cancelamento = new AbortController();

    const baixar = async () => {
      baixando = true;
      const larga = matchMedia('(min-width: 768px)').matches;
      const arquivo = larga ? src : (srcCelular ?? src);
      try {
        const resposta = await fetch(arquivo, { signal: cancelamento.signal });
        if (!resposta.ok) throw new Error(`vídeo: resposta ${resposta.status}`);
        const conteudo = await resposta.blob();
        if (cancelamento.signal.aborted) return;
        endereco = URL.createObjectURL(conteudo);
        video.src = endereco;
        atualizar();
      } catch {
        baixando = false; // fica a capa; tenta de novo quando o vídeo voltar a aparecer na tela
      }
    };
    const atualizar = () => {
      if (!naTela || videos.ler().pausado) {
        video.pause();
        return;
      }
      if (!endereco) {
        if (!baixando) void baixar();
        return;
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
      cancelamento.abort();
      if (endereco) {
        video.removeAttribute('src');
        URL.revokeObjectURL(endereco);
      }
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
