'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icone } from '@/components/ui/Icone';
import { contato } from '@/content/contato';
import { ehAssunto, validar, type Campo, type Erros } from '@/lib/formulario';
import { linkWhatsapp, montarMensagem } from '@/lib/whatsapp';

const { assunto, frase, mensagem, nome } = contato;

function Erro({ id, texto }: { id: string; texto?: string }) {
  return (
    <p id={id} role="alert" className="mt-2 font-medium text-erro empty:hidden">
      {texto}
    </p>
  );
}

/** Uma frase para completar. Enviar abre o WhatsApp da Lú com a mensagem pronta. */
export function Formulario() {
  const form = useRef<HTMLFormElement>(null);
  const [erros, setErros] = useState<Erros>({});

  // Links como "Pedir uma proposta" (data-assunto) já deixam o assunto escolhido.
  useEffect(() => {
    const aoClicar = (evento: MouseEvent) => {
      const link = (evento.target as Element).closest<HTMLElement>('a[data-assunto]');
      const escolhido = link?.dataset.assunto;
      const seletor = form.current?.querySelector<HTMLSelectElement>('#f-assunto');
      if (seletor && ehAssunto(escolhido)) seletor.value = escolhido;
    };
    document.addEventListener('click', aoClicar);
    return () => document.removeEventListener('click', aoClicar);
  }, []);

  const limparErro = (campo: Campo) => setErros((atuais) => ({ ...atuais, [campo]: undefined }));

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    const resultado = validar({
      nome: campos.get('name'),
      assunto: campos.get('subject'),
      mensagem: campos.get('message'),
    });
    if (!resultado.ok) {
      setErros(resultado.erros);
      const primeiro = resultado.erros.nome ? '#f-nome' : '#f-msg';
      evento.currentTarget.querySelector<HTMLElement>(primeiro)?.focus();
      return;
    }
    setErros({});
    const url = linkWhatsapp(montarMensagem(resultado.dados));
    // Com "noopener" no window.open, o retorno é sempre nulo e não dá para saber se a aba abriu.
    const aba = window.open(url, '_blank');
    if (aba) aba.opener = null;
    else window.location.href = url;
  };

  return (
    // method="dialog": se alguém enviar antes de a página terminar de carregar, nada acontece. Sem
    // isso, o navegador recarregaria a página com o nome e a mensagem expostos no endereço.
    <form
      ref={form}
      id="form-contato"
      method="dialog"
      noValidate
      onSubmit={enviar}
      className="mt-10 rounded-[2rem] bg-white p-6 shadow-xl shadow-noite/5 sm:p-12 noscript:hidden"
      data-revelar
    >
      <p className="font-serif text-[1.75rem] leading-[1.9] text-noite sm:text-[2.6rem] sm:leading-[1.8]">
        {frase.antesDoNome}{' '}
        <label htmlFor="f-nome" className="sr-only">
          {nome.rotulo}
        </label>
        <input
          id="f-nome"
          name="name"
          type="text"
          required
          aria-invalid={Boolean(erros.nome)}
          aria-describedby="erro-nome"
          onInput={() => limparErro('nome')}
          autoComplete="name"
          placeholder={nome.dica}
          className="w-full lacuna aria-invalid:border-erro aria-invalid:focus:border-erro sm:w-64"
        />{' '}
        {frase.antesDoAssunto}{' '}
        <label htmlFor="f-assunto" className="sr-only">
          {assunto.rotulo}
        </label>
        <span className="inline-flex max-w-full items-baseline">
          <select
            id="f-assunto"
            name="subject"
            required
            className="[field-sizing:content] lacuna pr-7 font-semibold text-azul"
          >
            {Object.entries(assunto.opcoes).map(([valor, texto]) => (
              <option key={valor} value={valor}>
                {texto}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none -ml-6 size-5 shrink-0 self-center text-azul"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
          <span>.</span>
        </span>
      </p>
      <Erro id="erro-nome" texto={erros.nome} />

      <div className="mt-8">
        <label htmlFor="f-msg" className="mb-1.5 block font-semibold text-noite">
          {mensagem.rotulo} <span className="font-normal">{mensagem.opcional}</span>
        </label>
        <textarea
          id="f-msg"
          name="message"
          rows={4}
          aria-invalid={Boolean(erros.mensagem)}
          aria-describedby="erro-mensagem"
          onInput={() => limparErro('mensagem')}
          placeholder={mensagem.dica}
          className="campo resize-y border-transparent bg-creme aria-invalid:border-erro aria-invalid:focus:border-erro"
        />
        <Erro id="erro-mensagem" texto={erros.mensagem} />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn w-full shrink-0 bg-zap-botao whitespace-nowrap text-white hover:-translate-y-0.5 hover:bg-zap-botao-escuro sm:w-auto sm:px-8"
        >
          <Icone nome="whatsapp" /> {contato.botao}
        </button>
        <p className="text-sm">
          {contato.aviso} {contato.privacidade.texto}{' '}
          <a href="/privacidade" className="underline underline-offset-4 hover:text-azul">
            {contato.privacidade.link}
          </a>
        </p>
      </div>
    </form>
  );
}
