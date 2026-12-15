import { site } from '@/config/site';
import { contato, mensagemPadrao } from '@/content/contato';
import type { DadosContato } from './formulario';

export function linkWhatsapp(mensagem: string = mensagemPadrao): string {
  return `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Monta, a partir do formulário já validado, o texto que a pessoa envia pelo WhatsApp. */
export function montarMensagem({ nome, assunto, mensagem }: DadosContato): string {
  const { antesDoNome, antesDoAssunto } = contato.frase;
  const frase = `${antesDoNome} ${nome} ${antesDoAssunto} ${contato.assunto.opcoes[assunto]}.`;
  return mensagem ? `${frase}\n\n${mensagem}` : frase;
}
