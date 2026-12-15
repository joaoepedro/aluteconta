import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { site } from '@/config/site';
import { geral } from '@/content/geral';
import { classesFontes } from './fontes';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icon-180.png',
  },
  // Sem isso, o iPhone transforma números do texto em links de telefone.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: site.corTema };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.idioma} className={classesFontes}>
      <body>
        <a
          href="#conteudo"
          className="sr-only z-50 rounded-full bg-noite px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {geral.pularParaConteudo}
        </a>
        {children}
      </body>
    </html>
  );
}
