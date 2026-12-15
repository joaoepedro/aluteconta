import { Foto } from '@/components/ui/Foto';
import { BotaoPausa } from '@/components/ui/BotaoPausa';
import { Icone } from '@/components/ui/Icone';
import { TituloSecao } from '@/components/ui/TituloSecao';
import { VideoDeFundo } from '@/components/ui/VideoDeFundo';
import { servicos, type Servico } from '@/content/servicos';
import { numerar } from '@/lib/texto';

function Midia({ midia }: { midia: Servico['midia'] }) {
  if (midia.tipo === 'video') {
    return (
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-noite">
        <Foto
          nome={`${midia.nome}-capa`}
          alt={midia.rotulo}
          sizes="(min-width: 1024px) 384px, 92vw"
          className="size-full object-cover"
        />
        <VideoDeFundo src={`/videos/${midia.nome}.mp4`} visivel={0.35} />
        <BotaoPausa className="bottom-3 left-3" />
      </div>
    );
  }
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-noite p-5 sm:p-6">
      <div className="relative flex h-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#0b2b63] to-azul ring-6 ring-black/40">
        <Foto nome="logo" alt="" sizes="80px" className="size-20" />
        <p className="mt-3 font-serif text-2xl text-white">{midia.frase}</p>
        <span className="absolute top-3 right-3 rounded-full bg-laranja px-3 py-1 text-sm font-bold text-noite">
          {midia.selo}
        </span>
      </div>
    </div>
  );
}

/** O que eu faço: índice numerado, como um sumário de revista. */
export function Servicos() {
  return (
    <section id="servicos" className="bg-papel py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl" data-revelar>
          <p className="font-script text-4xl text-laranja-texto">{servicos.sobretitulo}</p>
          <TituloSecao titulo={servicos.titulo} className="mt-1" />
          <p className="mt-4 text-lg">{servicos.texto}</p>
        </div>

        <ol className="mt-12 border-b border-areia sm:mt-16">
          {servicos.lista.map((servico, i) => (
            <li
              key={servico.assunto}
              className="grid gap-5 border-t border-areia py-8 sm:py-10 lg:grid-cols-[7rem_minmax(0,1fr)_24rem] lg:items-start lg:gap-10"
              data-revelar
            >
              <div className="flex items-baseline gap-4 lg:contents">
                <span
                  className="font-serif text-5xl leading-none text-laranja-texto lg:text-8xl lg:leading-[0.85]"
                  aria-hidden="true"
                >
                  {numerar(i)}
                </span>
                <h3 className="text-[1.7rem] leading-tight lg:hidden">{servico.nome}</h3>
              </div>

              <div className="lg:order-last">
                <Midia midia={servico.midia} />
              </div>

              <div>
                <h3 className="hidden text-4xl leading-tight lg:block">{servico.nome}</h3>
                <p className="text-xl leading-snug font-medium text-noite lg:mt-3">
                  {servico.chamada}
                </p>
                <p className="mt-3 text-lg">{servico.texto}</p>
                <p className="mt-4 text-sm">{servico.inclui.join(' · ')}</p>
                <a
                  href="#contato"
                  data-assunto={servico.assunto}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-azul no-underline hover:text-noite"
                >
                  {servicos.link} <Icone nome="seta" />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
