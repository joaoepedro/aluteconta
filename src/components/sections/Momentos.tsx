import { Foto } from '@/components/ui/Foto';
import { Icone } from '@/components/ui/Icone';
import { LinkExterno } from '@/components/ui/LinkExterno';
import { TituloSecao } from '@/components/ui/TituloSecao';
import { site } from '@/config/site';
import { momentos } from '@/content/momentos';

const classeLink = 'mt-3 inline-flex items-center gap-2 font-semibold underline underline-offset-4';

export function Momentos() {
  const { fotos, instagram, youtube } = momentos;
  const colunas = fotos.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2';
  return (
    <section id="momentos" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"
          data-revelar
        >
          <div>
            <p className="font-script text-4xl text-laranja-texto">{momentos.sobretitulo}</p>
            <TituloSecao titulo={momentos.titulo} className="mt-1" />
          </div>
          <LinkExterno href={site.redes.instagram.url} className="btn-claro">
            <Icone nome="instagram" /> {site.redes.instagram.usuario}
          </LinkExterno>
        </div>

        <ul
          className={`mt-12 grid auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[17rem] ${colunas}`}
          data-revelar
        >
          {fotos.map((foto, i) => (
            <li
              key={foto.arquivo}
              className={`group relative overflow-hidden rounded-[1.75rem] ${i === 0 ? 'row-span-2' : ''}`}
            >
              <Foto
                nome={foto.arquivo}
                alt={foto.mostrarLegenda ? '' : foto.legenda}
                sizes="(min-width: 1024px) 540px, (min-width: 640px) 45vw, 92vw"
                className="size-full object-cover object-top transition duration-700 group-hover:scale-105"
              />
              {foto.mostrarLegenda && (
                <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noite/80 to-transparent p-5 pt-12 text-white">
                  {foto.legenda}
                </p>
              )}
            </li>
          ))}
          <li className="flex flex-col justify-between rounded-[1.75rem] bg-azul p-7 text-white foco-claro">
            <Icone nome="instagram" className="size-9" />
            <div>
              <p className="font-serif text-3xl leading-tight">{instagram.titulo}</p>
              <LinkExterno href={site.redes.instagram.url} className={`${classeLink} text-white`}>
                {`${instagram.link} ${site.redes.instagram.usuario}`}
              </LinkExterno>
            </div>
          </li>
          <li className="flex flex-col justify-between rounded-[1.75rem] bg-areia p-7 text-noite">
            <Icone nome="youtube" className="size-9 text-laranja-texto" />
            <div>
              <p className="font-serif text-3xl leading-tight">{youtube.titulo}</p>
              <LinkExterno href={site.redes.youtube.url} className={`${classeLink} text-azul`}>
                {youtube.link}
              </LinkExterno>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
