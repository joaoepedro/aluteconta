import type { Metadata } from 'next';
import Link from 'next/link';
import { Rodape } from '@/components/sections/Rodape';
import { Icone } from '@/components/ui/Icone';
import { naoEncontrada } from '@/content/nao-encontrada';

export const metadata: Metadata = {
  title: naoEncontrada.tituloPagina,
  robots: { index: false },
};

export default function NaoEncontrada() {
  const { titulo, contato } = naoEncontrada;
  return (
    <>
      <main
        id="conteudo"
        className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8"
      >
        <p className="-rotate-2 font-script text-4xl text-laranja-texto">
          {naoEncontrada.sobretitulo}
        </p>
        <h1 className="mt-3 text-5xl leading-[1.02] sm:text-6xl">
          <span className="serifa">{titulo.serifa}</span>{' '}
          <span className="destaque text-[0.78em] text-azul">{titulo.destaque}</span>
        </h1>
        <p className="mt-5 text-lg">{naoEncontrada.texto}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" prefetch={false} className="btn-primario">
            {naoEncontrada.botao} <Icone nome="seta" />
          </Link>
          <a href={`/${contato.href}`} className="btn-claro">
            {contato.texto}
          </a>
        </div>
      </main>
      <Rodape />
    </>
  );
}
