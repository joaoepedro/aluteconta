'use client';

import { useEffect, useRef, useState } from 'react';
import { Foto } from '@/components/ui/Foto';
import { Icone } from '@/components/ui/Icone';
import { site } from '@/config/site';
import { menu } from '@/content/menu';

const ID_LISTA = 'menu-celular';
const itensDesktop = menu.itens.filter((item) => item.href !== '#inicio');

/** Seção atual: a última cujo topo passou de 35% da tela; no fim da página, a última de todas. */
function secaoAtual(): string {
  const secoes = menu.itens.map((item) => item.href);
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
    return secoes.at(-1) ?? '';
  }
  const linha = window.innerHeight * 0.35;
  const passou = secoes.filter((href) => {
    const topo = document.querySelector(href)?.getBoundingClientRect().top;
    return topo !== undefined && topo <= linha;
  });
  return passou.at(-1) ?? secoes[0] ?? '';
}

/**
 * Menu em pílula, fixo no topo. Fica escondido até a pessoa rolar a página (ou chegar nele pelo
 * teclado) e destaca a seção visível. Abaixo de 1024px, a lista abre dentro da própria pílula.
 */
export function Menu() {
  const [aberto, setAberto] = useState(false);
  const [noTopo, setNoTopo] = useState(true);
  const [atual, setAtual] = useState('#inicio');
  const botao = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const marcador = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      setNoTopo(window.scrollY < 120);
      setAtual(secaoAtual());
    };
    const agendar = () => {
      quadro ||= requestAnimationFrame(atualizar);
    };
    agendar();
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
    };
  }, []);

  // Marcador que desliza até o item atual
  useEffect(() => {
    const mover = () => {
      const alvo = lista.current?.querySelector<HTMLElement>(`a[href="${atual}"]`);
      if (!marcador.current) return;
      marcador.current.style.opacity = alvo ? '1' : '0';
      if (!alvo) return;
      marcador.current.style.left = `${alvo.offsetLeft}px`;
      marcador.current.style.width = `${alvo.offsetWidth}px`;
    };
    mover();
    document.fonts.ready.then(mover);
    window.addEventListener('resize', mover);
    return () => window.removeEventListener('resize', mover);
  }, [atual]);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key !== 'Escape') return;
      setAberto(false);
      botao.current?.focus();
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [aberto]);

  const marcaAtual = (href: string) => (href === atual ? true : undefined);

  return (
    <header
      data-cabecalho
      data-topo={noTopo && !aberto ? '' : undefined}
      className="fixed inset-x-0 top-3 z-40 px-3 transition duration-300 ease-out sm:top-5 com-js:data-topo:not-focus-within:pointer-events-none com-js:data-topo:not-focus-within:-translate-y-[calc(100%+1.5rem)] com-js:data-topo:not-focus-within:opacity-0"
    >
      <nav
        aria-label={menu.rotulo}
        className="mx-auto max-w-5xl rounded-[1.75rem] bg-white/85 px-2 py-2 shadow-lg ring-1 shadow-noite/10 ring-noite/10 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-2">
          <a
            href="#inicio"
            className="flex shrink-0 items-center gap-2 rounded-full py-0.5 pr-3 pl-1 no-underline"
          >
            <Foto nome="logo" alt="" sizes="40px" className="size-10" />
            <span className="text-lg font-bold tracking-tight text-noite lg:sr-only xl:not-sr-only">
              {site.nome}
            </span>
          </a>

          <div className="relative hidden lg:block">
            <span
              ref={marcador}
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-0 rounded-full bg-azul-claro opacity-0 transition-[left,width,opacity] duration-300 ease-out"
            />
            <ul ref={lista} className="flex items-center">
              {itensDesktop.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={marcaAtual(item.href)}
                    className="relative block rounded-full px-4 py-2 text-[0.95rem] font-medium text-noite/80 no-underline transition-colors hover:text-noite aria-[current=true]:text-azul"
                  >
                    {item.texto}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-1">
            <a
              href={menu.botao.href}
              className="btn-primario hidden !px-5 !py-2.5 text-sm sm:inline-flex"
            >
              {menu.botao.texto}
            </a>
            <button
              ref={botao}
              type="button"
              aria-expanded={aberto}
              aria-controls={ID_LISTA}
              onClick={() => setAberto(!aberto)}
              className="flex size-11 items-center justify-center rounded-full text-noite hover:bg-creme lg:hidden noscript:hidden"
            >
              <span className="sr-only">{aberto ? menu.fechar : menu.abrir}</span>
              <span className="grid *:col-start-1 *:row-start-1">
                <Icone
                  nome="menu"
                  className={`size-6 transition duration-300 ${aberto ? 'rotate-90 opacity-0' : ''}`}
                />
                <Icone
                  nome="fechar"
                  className={`size-6 transition duration-300 ${aberto ? '' : '-rotate-90 opacity-0'}`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* A altura vai de 0fr a 1fr, para a lista deslizar. Fechada, fica fora do teclado. */}
        <div
          id={ID_LISTA}
          className={`grid transition-[grid-template-rows,opacity,visibility] duration-400 ease-in-out motion-reduce:transition-none lg:hidden ${aberto ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr] opacity-0'}`}
        >
          <ul className="grid min-h-0 gap-1 overflow-hidden px-2 before:h-2 after:h-1">
            {menu.itens.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={marcaAtual(item.href)}
                  onClick={() => setAberto(false)}
                  className="block rounded-2xl px-4 py-2.5 font-serif text-2xl text-noite no-underline hover:bg-creme aria-[current=true]:bg-azul-claro"
                >
                  {item.texto}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a
                href={menu.botao.href}
                onClick={() => setAberto(false)}
                className="btn-primario w-full"
              >
                {menu.botao.texto}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
