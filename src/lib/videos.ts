/** Estado dos vídeos de fundo, dividido entre os vídeos e os botões de pausa. */
type Estado = {
  /** Algum vídeo já tocou. Antes disso não há o que pausar, e o botão não aparece. */
  ativo: boolean;
  pausado: boolean;
};

const inicial: Estado = { ativo: false, pausado: false };
let estado = inicial;
const ouvintes = new Set<() => void>();

function mudar(novo: Partial<Estado>) {
  estado = { ...estado, ...novo };
  ouvintes.forEach((avisar) => avisar());
}

export const videos = {
  ler: () => estado,
  lerNoServidor: () => inicial,
  assinar(avisar: () => void) {
    ouvintes.add(avisar);
    return () => {
      ouvintes.delete(avisar);
    };
  },
  marcarAtivo() {
    if (!estado.ativo) mudar({ ativo: true });
  },
  alternarPausa: () => mudar({ pausado: !estado.pausado }),
};
