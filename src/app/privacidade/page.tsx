import Link from 'next/link';
import { Rodape } from '@/components/sections/Rodape';
import { LinkExterno } from '@/components/ui/LinkExterno';
import { site } from '@/config/site';
import { privacidade } from '@/content/privacidade';
import { metadados } from '@/lib/seo';
import { linkWhatsapp } from '@/lib/whatsapp';

export const metadata = metadados({
  titulo: privacidade.tituloPagina,
  descricao: privacidade.descricao,
  caminho: '/privacidade',
});

export default function Privacidade() {
  const { titulo } = privacidade;
  return (
    <>
      <main id="conteudo" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <Link
          href="/"
          prefetch={false}
          className="font-semibold text-azul underline underline-offset-4"
        >
          {privacidade.voltar}
        </Link>
        <h1 className="mt-8 text-5xl leading-[1.02] sm:text-6xl">
          <span className="serifa">{titulo.serifa}</span>{' '}
          <span className="destaque text-[0.78em] text-laranja-texto">{titulo.destaque}</span>
        </h1>
        <p className="mt-4 text-sm">{privacidade.atualizacao}</p>
        {privacidade.blocos.map((bloco) => (
          <section key={bloco.titulo} className="mt-10">
            <h2 className="text-2xl">{bloco.titulo}</h2>
            {bloco.paragrafos.map((paragrafo) => (
              <p key={paragrafo} className="mt-3 text-lg">
                {paragrafo}
              </p>
            ))}
          </section>
        ))}
        <LinkExterno
          href={linkWhatsapp()}
          className="mt-3 inline-block text-lg font-semibold text-azul underline underline-offset-4"
        >
          {site.contato.whatsappVisivel}
        </LinkExterno>
      </main>
      <Rodape />
    </>
  );
}
