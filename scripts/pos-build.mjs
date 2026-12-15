// Roda depois do `next build`. Tira os scripts embutidos de cada página de out/ e junta num arquivo
// próprio, para a Content-Security-Policy poder proibir qualquer script dentro do HTML.
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SAIDA = 'out';
const PASTA = '_next/static/pagina';
const SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script>/g;
const ehDado = (atributos) => /type="application\/(ld\+)?json"/.test(atributos);

await mkdir(path.join(SAIDA, PASTA), { recursive: true });
const paginas = (await readdir(SAIDA, { recursive: true })).filter((f) => f.endsWith('.html'));

for (const pagina of paginas) {
  const arquivo = path.join(SAIDA, pagina);
  const html = await readFile(arquivo, 'utf8');

  const dados = [];
  const partida = [];
  const limpo = html.replace(SCRIPT, (tudo, atributos, codigo) => {
    if (/\bsrc=/.test(atributos) || ehDado(atributos)) return tudo;
    // O script de partida liga o React: vai por último, quando os dados da página já chegaram.
    (atributos.includes('id="_R_"') ? partida : dados).push(codigo);
    return '';
  });
  if (partida.length !== 1 || dados.length === 0) {
    throw new Error(
      `${pagina}: scripts do Next em formato inesperado. Revise scripts/pos-build.mjs.`,
    );
  }
  if (/\son[a-z]+="|\sstyle="|<style\b/.test(limpo)) {
    throw new Error(`${pagina}: há estilo ou evento embutido no HTML, que a CSP bloqueia.`);
  }

  const codigo = [...dados, ...partida].join(';\n') + ';\n';
  const nome = `${createHash('sha256').update(codigo).digest('hex').slice(0, 16)}.js`;
  await writeFile(path.join(SAIDA, PASTA, nome), codigo);
  await writeFile(
    arquivo,
    limpo.replace('</head>', `<script src="/${PASTA}/${nome}" defer></script></head>`),
  );
}

const linhas = (await readFile(path.join(SAIDA, '_headers'), 'utf8')).split('\n');
if (linhas.some((linha) => linha.length > 2000)) {
  throw new Error('_headers: há linha com mais de 2.000 caracteres, o limite da Cloudflare.');
}
console.log(`Scripts separados do HTML em ${paginas.length} páginas.`);
