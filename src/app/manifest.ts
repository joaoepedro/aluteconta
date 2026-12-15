import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.nome,
    short_name: 'A Lú Te Conta',
    description: site.seo.descricao,
    lang: site.idioma,
    start_url: '/',
    display: 'browser',
    background_color: site.corTema,
    theme_color: '#02388e',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-recortavel-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
