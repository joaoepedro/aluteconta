import { Foto } from '@/components/ui/Foto';
import { Icone } from '@/components/ui/Icone';
import { SimboloCafe } from '@/components/ui/SimboloCafe';
import { TituloSecao } from '@/components/ui/TituloSecao';
import { cafeConexao } from '@/content/cafe-conexao';

/** Café Conexão: o que é, o que a empresa anfitriã ganha e como acontece. */
export function CafeConexao() {
  const { anfitriao, beneficios, botao, manifesto } = cafeConexao;
  return (
    <section
      id="cafe-conexao"
      className="relative overflow-hidden bg-verde-escuro py-20 text-white foco-claro sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 size-[32rem] rounded-full bg-verde opacity-60 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="mx-auto w-56 sm:w-72 lg:w-full lg:max-w-sm" data-revelar>
            <Foto
              nome="logo-cafe-conexao"
              alt={cafeConexao.altLogo}
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 288px, 224px"
              className="h-auto w-full drop-shadow-2xl"
            />
          </div>
          <div data-revelar>
            <p className="font-script text-4xl text-bege">{cafeConexao.sobretitulo}</p>
            <TituloSecao
              titulo={cafeConexao.titulo}
              className="mt-1 text-white"
              classeDestaque="text-[0.85em] text-bege"
            />
            <p className="mt-4 text-2xl leading-snug font-semibold tracking-tight text-white">
              {cafeConexao.frase}
            </p>
            {cafeConexao.paragrafos.map((paragrafo) => (
              <p key={paragrafo} className="mt-4 text-lg text-white/85">
                {paragrafo}
              </p>
            ))}
          </div>
        </div>

        <hr className="mx-auto my-14 w-32 rounded-full border-t-2 border-caramelo/60 sm:my-20 sm:w-48" />

        <div>
          <div className="max-w-2xl" data-revelar>
            <h3 className="text-3xl leading-tight text-white sm:text-4xl">{anfitriao.titulo}</h3>
            <p className="mt-4 text-lg text-white/85">{anfitriao.texto}</p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {beneficios.map((beneficio) => (
              <li
                key={beneficio.titulo}
                className="rounded-3xl bg-white/[0.06] p-7 ring-1 ring-white/15"
                data-revelar
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-bege text-verde-escuro">
                  <Icone nome={beneficio.icone} className="size-6" />
                </span>
                <h4 className="mt-5 text-xl font-semibold tracking-tight text-white">
                  {beneficio.titulo}
                </h4>
                <p className="mt-2 text-white/80">{beneficio.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* como acontece: cada frase na cor de uma parte do símbolo */}
        <div
          className="mt-16 grid justify-items-center gap-4 text-center font-serif text-[2.15rem] leading-[1.06] sm:mt-24 lg:grid-cols-[1fr_15rem_1fr] lg:items-center lg:gap-x-12 lg:gap-y-8 lg:text-[3.2rem]"
          data-revelar
        >
          <SimboloCafe className="mb-3 w-38 lg:order-2 lg:mb-0 lg:w-60" />
          <p className="text-balance text-folha lg:order-1 lg:max-w-68 lg:justify-self-end lg:text-right">
            {manifesto[0]}
          </p>
          <p className="text-balance text-caramelo lg:order-3 lg:max-w-68 lg:justify-self-start lg:text-left">
            {manifesto[1]}
          </p>
          <p className="text-balance text-creme lg:order-4 lg:col-span-3 lg:text-[4.6rem]">
            {manifesto[2]}
          </p>
        </div>
        <div className="mt-10 flex justify-center sm:mt-12" data-revelar>
          <a
            href={botao.href}
            data-assunto={botao.assunto}
            className="btn bg-white text-noite hover:-translate-y-0.5"
          >
            {botao.texto} <Icone nome="seta" />
          </a>
        </div>
      </div>
    </section>
  );
}
