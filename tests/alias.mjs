// Ensina o Node a resolver os caminhos "@/..." do tsconfig nos testes sem navegador.
import { registerHooks } from 'node:module';

const src = new URL('../src/', import.meta.url);

registerHooks({
  resolve: (caminho, contexto, proximo) =>
    proximo(
      caminho.startsWith('@/') ? new URL(`${caminho.slice(2)}.ts`, src).href : caminho,
      contexto,
    ),
});
