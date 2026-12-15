import { Foto } from '@/components/ui/Foto';
import { TituloSecao } from '@/components/ui/TituloSecao';
import { sobre } from '@/content/sobre';
import { numerar } from '@/lib/texto';

export function Sobre() {
  return (
    <section id="sobre" className="bg-creme py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Foto recortada, direto no fundo da seção, com uma sombra leve no chão */}
        <div className="relative mx-auto w-72 sm:w-88 lg:w-96" data-revelar>
          <div className="absolute inset-x-[12%] -bottom-[1.2%] h-[5%] bg-[radial-gradient(closest-side,rgb(20_33_58/0.28),transparent)]" />
          <Foto
            nome="lu-corpo-inteiro"
            alt={sobre.altFoto}
            sizes="(min-width: 1024px) 258px, (min-width: 640px) 236px, 193px"
            className="relative mx-auto h-auto w-[67%]"
          />
          <p className="absolute bottom-[16%] -left-3 -rotate-6 rounded-2xl bg-white px-5 py-2 font-script text-3xl text-laranja-texto shadow-lg sm:-left-2">
            {sobre.etiquetaFoto}
          </p>
        </div>

        <div data-revelar>
          <p className="text-sm font-semibold tracking-[0.2em] text-laranja-texto uppercase">
            {sobre.sobretitulo}
          </p>
          <TituloSecao
            titulo={sobre.titulo}
            className="mt-3"
            classeDestaque="text-azul text-[0.78em]"
          />
          <div className="mt-6 space-y-4 text-lg">
            {sobre.paragrafos.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>

          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {sobre.trajetoria.map((marco, i) => (
              <li key={marco.titulo} className="border-l-2 border-areia pl-5">
                <span className="font-serif text-2xl leading-none text-laranja-texto">
                  {numerar(i)}
                </span>
                <h3 className="mt-1 text-xl">{marco.titulo}</h3>
                <p className="mt-1 text-base">{marco.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
