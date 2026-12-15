import { Abertura } from '@/components/sections/Abertura';
import { CafeConexao } from '@/components/sections/CafeConexao';
import { Contato } from '@/components/sections/Contato';
import { Menu } from '@/components/sections/Menu';
import { Momentos } from '@/components/sections/Momentos';
import { Rodape } from '@/components/sections/Rodape';
import { Servicos } from '@/components/sections/Servicos';
import { Sobre } from '@/components/sections/Sobre';
import { BotaoWhatsapp } from '@/components/ui/BotaoWhatsapp';
import { Revelador } from '@/components/ui/Revelador';
import { site } from '@/config/site';
import { dadosEstruturados, metadados } from '@/lib/seo';

export const metadata = metadados({ ...site.seo, caminho: '/' });

export default function Pagina() {
  return (
    <>
      <Menu />
      <main id="conteudo">
        <Abertura />
        <Servicos />
        <CafeConexao />
        <Sobre />
        <Momentos />
        <Contato />
        <BotaoWhatsapp />
      </main>
      <Rodape />
      <Revelador />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dadosEstruturados).replace(/</g, '\\u003c'),
        }}
      />
    </>
  );
}
