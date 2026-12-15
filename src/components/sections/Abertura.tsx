import { Foto } from '@/components/ui/Foto';
import { BotaoPausa } from '@/components/ui/BotaoPausa';
import { Icone } from '@/components/ui/Icone';
import { VideoDeFundo } from '@/components/ui/VideoDeFundo';
import { abertura } from '@/content/abertura';

/** Abertura: mosaico de fotos e vídeos sob um véu, com a frase em destaque. */
export function Abertura() {
  const { saudacao, titulo, botaoPrincipal, botaoSecundario, rolar } = abertura;
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-noite text-white foco-claro"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Foto
          nome="hero-capa-celular"
          nomeTelaLarga="hero-capa"
          alt=""
          sizes="100vw"
          prioridade
          className="absolute inset-0 size-full object-cover"
        />
        <VideoDeFundo
          src="/videos/hero-mosaico.mp4"
          srcCelular="/videos/hero-mosaico-celular.mp4"
        />
        {/* véu */}
        <div className="absolute inset-0 bg-noite/[0.72]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(20_33_58/0.6)_0%,rgb(20_33_58/0)_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-noite to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-28 text-center sm:px-8">
        <p className="hidden -rotate-2 font-script text-4xl text-amarelo sm:block">{saudacao}</p>
        <h1 className="mt-4 font-normal text-white sm:mt-5">
          <span className="block serifa text-[min(8.4vw,6.5rem)] leading-none whitespace-nowrap">
            {titulo.serifa}
          </span>{' '}
          <span className="mt-1 block destaque text-[min(7.4vw,5.5rem)] leading-[1.05] whitespace-nowrap text-amarelo">
            {titulo.destaque}
          </span>
        </h1>
        <div className="mt-10 flex flex-wrap justify-center gap-3 sm:mt-9">
          <a href={botaoPrincipal.href} className="btn-claro">
            {botaoPrincipal.texto} <Icone nome="seta" />
          </a>
          <a
            href={botaoSecundario.href}
            className="btn hidden text-white ring-1 ring-white/50 hover:bg-white/10 hover:ring-white sm:inline-flex"
          >
            {botaoSecundario.texto}
          </a>
        </div>
      </div>

      <a
        href={rolar.href}
        className="absolute bottom-5 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full text-white/80 hover:text-white"
        aria-label={rolar.texto}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-8 motion-safe:animate-bounce"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m5 9 7 7 7-7" />
        </svg>
      </a>
      <BotaoPausa className="bottom-5 left-4 sm:left-6" />
    </section>
  );
}
