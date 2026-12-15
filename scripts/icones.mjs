// Gera os ícones do site a partir de imagens-originais/logo.png. Uso: npm run icones
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const ORIGEM = 'imagens-originais/logo.png';
const FUNDO = '#fffaf3';
const transparente = { r: 0, g: 0, b: 0, alpha: 0 };

const logo = (lado) =>
  sharp(ORIGEM).resize(lado, lado, { fit: 'contain', background: transparente }).png().toBuffer();

/** Logo menor sobre fundo liso, para aparelhos que recortam o ícone ou pintam o vazio de preto. */
async function comFundo(lado, proporcao) {
  const input = await logo(Math.round(lado * proporcao));
  return sharp({ create: { width: lado, height: lado, channels: 3, background: FUNDO } })
    .composite([{ input }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Arquivo .ico com um PNG por tamanho. */
async function ico(lados) {
  const pngs = await Promise.all(lados.map(logo));
  const cabecalho = Buffer.alloc(6 + 16 * lados.length);
  cabecalho.writeUInt16LE(1, 2);
  cabecalho.writeUInt16LE(lados.length, 4);
  let inicio = cabecalho.length;
  pngs.forEach((png, i) => {
    const p = 6 + 16 * i;
    cabecalho.writeUInt8(lados[i], p);
    cabecalho.writeUInt8(lados[i], p + 1);
    cabecalho.writeUInt16LE(1, p + 4);
    cabecalho.writeUInt16LE(32, p + 6);
    cabecalho.writeUInt32LE(png.length, p + 8);
    cabecalho.writeUInt32LE(inicio, p + 12);
    inicio += png.length;
  });
  return Buffer.concat([cabecalho, ...pngs]);
}

await writeFile('public/favicon.ico', await ico([16, 32, 48]));
await writeFile('public/icon-192.png', await logo(192));
await writeFile('public/icon-512.png', await logo(512));
await writeFile('public/icon-180.png', await comFundo(180, 0.88));
await writeFile('public/icon-recortavel-512.png', await comFundo(512, 0.76));
