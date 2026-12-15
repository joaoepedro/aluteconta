import { Foto } from '@/components/ui/Foto';
import { LinkExterno } from '@/components/ui/LinkExterno';
import { site } from '@/config/site';
import { menu } from '@/content/menu';
import { rodape } from '@/content/rodape';

export function Rodape() {
  return (
    <footer className="bg-noite text-white/80 foco-claro">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-14 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-left">
        <div className="flex items-center gap-4">
          <Foto nome="logo" alt="" sizes="56px" className="size-14" />
          <div>
            <p className="text-xl font-bold tracking-tight text-white">{site.nome}</p>
            <p className="text-sm">
              {site.pessoa.nome} · {site.local.cidade}/{site.local.estado}
            </p>
          </div>
        </div>
        <nav aria-label={rodape.rotuloNavegacao}>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {menu.itens.map((item) => (
              <li key={item.href}>
                <a href={`/${item.href}`} className="hover:text-white">
                  {item.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        {/* no celular, a sobra embaixo evita que o botão do WhatsApp cubra os créditos */}
        <p className="mx-auto max-w-6xl px-5 pt-6 pb-24 text-center text-sm sm:px-8 sm:pb-6">
          © {new Date().getFullYear()} {site.nome} · {rodape.desenvolvidoPor}{' '}
          <LinkExterno href={site.autoria.url} className="text-white underline underline-offset-4">
            {site.autoria.nome}
          </LinkExterno>
        </p>
      </div>
    </footer>
  );
}
