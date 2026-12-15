import type { NomeFoto } from '@/components/ui/Foto';
import type { TituloDuplo } from './tipos';

export type Foto = {
  /** Nome do arquivo em imagens-originais/, sem extensão. */
  arquivo: NomeFoto;
  legenda: string;
  /** Sem legenda na foto, o texto continua servindo de descrição para leitores de tela. */
  mostrarLegenda: boolean;
};

export const momentos: {
  sobretitulo: string;
  titulo: TituloDuplo;
  fotos: Foto[];
  instagram: { titulo: string; link: string };
  youtube: { titulo: string; link: string };
} = {
  sobretitulo: 'momentos',
  titulo: { serifa: 'Por onde', destaque: 'a Lú passou' },
  fotos: [
    {
      arquivo: '01-a-lu-com-o-microfone-da-a-lu-te-conta',
      legenda: 'A Lú com o microfone do A Lú Te Conta!',
      mostrarLegenda: false,
    },
  ],
  /** O usuário do Instagram (src/config/site.ts) entra depois de "Seguir". */
  instagram: { titulo: 'Os bastidores ficam no Instagram', link: 'Seguir' },
  youtube: { titulo: 'Entrevistas completas no YouTube', link: 'Assistir no canal' },
};
