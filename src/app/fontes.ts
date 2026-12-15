import localFont from 'next/font/local';

// Fontes servidas pelo próprio site. Só as duas da primeira tela são pré-carregadas.
const bricolage = localFont({
  src: './fonts/bricolage-grotesque-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--fonte-bricolage',
  display: 'swap',
});
const instrument = localFont({
  src: './fonts/instrument-serif-latin-400-normal.woff2',
  weight: '400',
  variable: '--fonte-instrument',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});
const caveat = localFont({
  src: './fonts/caveat-latin-600-normal.woff2',
  weight: '600',
  variable: '--fonte-caveat',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

export const classesFontes = [bricolage, instrument, caveat]
  .map((fonte) => fonte.variable)
  .join(' ');
