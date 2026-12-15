'use client';

import { useSyncExternalStore } from 'react';
import { geral } from '@/content/geral';
import { videos } from '@/lib/videos';
import { Icone } from './Icone';

/** Pausa ou retoma todos os vídeos de fundo da página. Só aparece depois que algum toca. */
export function BotaoPausa({ className = '' }: { className?: string }) {
  const { ativo, pausado } = useSyncExternalStore(videos.assinar, videos.ler, videos.lerNoServidor);
  if (!ativo) return null;
  return (
    <button
      type="button"
      onClick={videos.alternarPausa}
      aria-label={pausado ? geral.tocarVideos : geral.pausarVideos}
      className={`absolute flex size-11 cursor-pointer items-center justify-center rounded-full bg-noite/70 text-white ring-1 ring-white/40 transition hover:bg-noite focus-visible:-outline-offset-6 focus-visible:outline-white ${className}`}
    >
      <Icone nome={pausado ? 'tocar' : 'pausa'} />
    </button>
  );
}
