import { Icone } from '@/components/ui/Icone';
import { LinkExterno } from '@/components/ui/LinkExterno';
import { TituloSecao } from '@/components/ui/TituloSecao';
import { site } from '@/config/site';
import { contato } from '@/content/contato';
import { linkWhatsapp } from '@/lib/whatsapp';
import { Formulario } from './Formulario';

const classeLink = 'hover:text-azul flex items-center gap-2 no-underline';

export function Contato() {
  return (
    <section id="contato" className="bg-creme py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="sm:text-center" data-revelar>
          <TituloSecao titulo={contato.titulo} />
          <p className="mt-4 text-lg sm:text-xl">{contato.texto}</p>
        </div>

        <Formulario />
        <div className="mt-10 hidden rounded-[2rem] bg-white p-6 sm:p-12 noscript:block">
          <p className="text-lg">{contato.semJavascript.texto}</p>
          <LinkExterno
            href={linkWhatsapp()}
            className="mt-6 btn bg-zap-botao text-white hover:bg-zap-botao-escuro"
          >
            <Icone nome="whatsapp" /> {contato.semJavascript.botao}
          </LinkExterno>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 sm:justify-center">
          <li>
            <LinkExterno href={linkWhatsapp()} className={classeLink}>
              <Icone nome="whatsapp" className="size-5 text-zap-botao" />
              {site.contato.whatsappVisivel}
              <span className="sr-only"> {contato.noWhatsapp}</span>
            </LinkExterno>
          </li>
          <li>
            <LinkExterno href={site.redes.instagram.url} className={classeLink}>
              <Icone nome="instagram" className="size-5 text-azul" />
              {site.redes.instagram.usuario}
              <span className="sr-only"> {contato.noInstagram}</span>
            </LinkExterno>
          </li>
        </ul>
      </div>
    </section>
  );
}
