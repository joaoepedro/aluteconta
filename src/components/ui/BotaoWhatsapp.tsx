import { geral } from '@/content/geral';
import { linkWhatsapp } from '@/lib/whatsapp';
import { Icone } from './Icone';
import { LinkExterno } from './LinkExterno';

/** Botão flutuante, sempre visível no canto da tela. */
export function BotaoWhatsapp() {
  return (
    <LinkExterno
      href={linkWhatsapp()}
      rotulo={geral.whatsappFlutuante}
      className="fixed right-4 bottom-4 z-30 flex size-14 items-center justify-center rounded-full bg-verde text-white shadow-lg ring-4 shadow-black/25 ring-white/70 transition hover:-translate-y-0.5 hover:shadow-xl sm:right-6 sm:bottom-6 sm:size-16"
    >
      <Icone nome="whatsapp" className="size-7 sm:size-8" />
    </LinkExterno>
  );
}
