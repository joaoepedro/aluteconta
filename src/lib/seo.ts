import type { Metadata } from 'next';
import { site } from '@/config/site';

/** Título, descrição, endereço canônico e cartão de compartilhamento de uma página. */
export function metadados(pagina: {
  titulo: string;
  descricao: string;
  caminho: string;
}): Metadata {
  const { titulo, descricao, caminho } = pagina;
  const { imagem } = site.seo;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: site.nome,
      title: titulo,
      description: descricao,
      url: caminho,
      images: [{ url: imagem.src, width: imagem.largura, height: imagem.altura, alt: imagem.alt }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

const absoluto = (caminho: string) => new URL(caminho, site.url).href;
const idPessoa = `${site.url}/#pessoa`;

/** Dados estruturados (schema.org) lidos pelos buscadores. */
export const dadosEstruturados = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': idPessoa,
      name: site.pessoa.nome,
      alternateName: site.pessoa.apelido,
      jobTitle: site.pessoa.profissao,
      description: site.seo.descricao,
      url: absoluto('/'),
      image: absoluto('/imagens/01-a-lu-com-o-microfone-da-a-lu-te-conta-682.webp'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.local.cidade,
        addressRegion: site.local.estado,
        addressCountry: site.local.pais,
      },
      sameAs: [site.redes.instagram.url, site.redes.youtube.url],
      brand: { '@type': 'Brand', name: site.nome, logo: absoluto('/icon-512.png') },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#site`,
      name: site.nome,
      url: absoluto('/'),
      inLanguage: site.idioma,
      publisher: { '@id': idPessoa },
    },
  ],
};
