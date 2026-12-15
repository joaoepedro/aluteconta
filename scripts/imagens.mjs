// Gera as versões AVIF e WebP de cada foto de imagens-originais/ em public/imagens/ e o arquivo
// src/lib/imagens.gerado.json, com os tamanhos. Uso: npm run imagens
// O sharp já vem junto com o Next; não é uma dependência a mais.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ORIGEM = 'imagens-originais';
const DESTINO = 'public/imagens';

// Larguras (px) por arquivo; as que não estão aqui usam o padrão.
const PADRAO = [400, 640, 900];
const LARGURAS = {
  logo: [40, 80, 120, 160],
  'logo-cafe-conexao': [320, 500],
  'lu-corpo-inteiro': [260, 400, 520, 702],
  'hero-capa': [1024, 1568],
  'hero-capa-celular': [480, 720],
  'entrevistas-capa': [480, 768, 960],
  'eventos-capa': [480, 768, 960],
};
// As capas da abertura ficam sob um véu escuro de 72%: aceitam mais compressão.
const QUALIDADE = { 'hero-capa': 45, 'hero-capa-celular': 45 };

await rm(DESTINO, { recursive: true, force: true });
await mkdir(DESTINO, { recursive: true });

const dados = {};
for (const arquivo of (await readdir(ORIGEM)).sort()) {
  const { name } = path.parse(arquivo);
  const original = sharp(path.join(ORIGEM, arquivo));
  const { width, height } = await original.metadata();
  // nunca amplia: uma largura maior que a original vira a original
  const larguras = [...new Set((LARGURAS[name] ?? PADRAO).map((l) => Math.min(l, width)))];
  const q = QUALIDADE[name] ?? 60;

  const pesos = [];
  for (const largura of larguras) {
    const base = original.clone().resize({ width: largura });
    const saida = path.join(DESTINO, `${name}-${largura}`);
    const avif = await base.clone().avif({ quality: q, effort: 6 }).toFile(`${saida}.avif`);
    const webp = await base
      .clone()
      .webp({ quality: q + 18, effort: 6 })
      .toFile(`${saida}.webp`);
    pesos.push(`${largura}px ${Math.round(avif.size / 1024)}/${Math.round(webp.size / 1024)} KB`);
  }
  dados[name] = { largura: width, altura: height, larguras };
  console.log(`${name} (avif/webp): ${pesos.join(', ')}`);
}
await writeFile('src/lib/imagens.gerado.json', JSON.stringify(dados, null, 2) + '\n');
