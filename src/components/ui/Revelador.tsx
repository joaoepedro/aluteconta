'use client';

import { useEffect } from 'react';

/** Faz os blocos com `data-revelar` aparecerem suavemente ao rolar (estilo em globals.css). */
export function Revelador() {
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.classList.add('visivel');
          observador.unobserve(entrada.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    document.querySelectorAll('[data-revelar]').forEach((bloco) => observador.observe(bloco));
    return () => observador.disconnect();
  }, []);

  return null;
}
