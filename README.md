# A Lú Te Conta!

Site da Luciene Moraes, a Lú: comunicadora e colunista em Franca/SP.
Endereço: [aluteconta.com.br](https://aluteconta.com.br)

Feito com Next.js, React, TypeScript e Tailwind CSS. O build gera HTML estático, servido pela
Cloudflare. O formulário não usa servidor: ele monta a mensagem e abre o WhatsApp.

## Rodar no computador

Precisa do Node na versão do arquivo `.nvmrc`.

```bash
npm install
npm run dev       # http://localhost:3000
```

## Onde mudar cada coisa

| O que                          | Onde                                           |
| ------------------------------ | ---------------------------------------------- |
| Textos                         | `src/content/`, um arquivo por seção           |
| WhatsApp, redes sociais e SEO  | `src/config/site.ts`                           |
| Cores e fontes                 | `src/app/globals.css`                          |
| Fotos                          | `imagens-originais/`, depois `npm run imagens` |
| Cabeçalhos e redirecionamentos | `public/_headers` e `public/_redirects`        |

## Publicar

Cada push na `main` publica o site. Antes, rode:

```bash
npm run check            # formatação, lint, tipos, testes e build
npm run test:navegador   # testes no Chrome, sobre o último build
```
