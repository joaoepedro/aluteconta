# A Lú Te Conta! (site em React)

Site de página única da Luciene Moraes, a Lú: comunicadora e colunista em Franca/SP.

Next.js (App Router) com `output: 'export'`: o build gera HTML estático em `out/`, servido pela
Cloudflare (Workers com Static Assets). Não há servidor, banco de dados nem segredos.

## Estrutura

| Pasta                      | O que tem                                                                     |
| -------------------------- | ----------------------------------------------------------------------------- |
| `src/app/`                 | layout, página (só monta as seções), fontes e `globals.css`                   |
| `src/components/sections/` | uma seção por arquivo                                                         |
| `src/components/ui/`       | peças reutilizadas: título, ícones, links                                     |
| `src/content/`             | **todos** os textos, links e listas, um arquivo por seção                     |
| `src/config/site.ts`       | contatos, redes sociais e dados de SEO                                        |
| `src/lib/`                 | utilidades (ex.: montar a mensagem do WhatsApp)                               |
| `public/`                  | vídeos, favicon e `imagens/`, que é gerada: não edite à mão                   |
| `imagens-originais/`       | fotos originais, de onde saem as de `public/imagens/`                         |
| `scripts/`                 | `imagens.mjs` e `icones.mjs` geram os arquivos; `pos-build.mjs` roda no build |
| `docs/`                    | notas internas, fora do Git: decisões, testes e passo a passo da publicação   |

## Comandos

Node na versão do `.nvmrc`.

- `npm install`, depois `npm run dev`: abre em http://localhost:3000
- `npm run check`: formatação, lint, tipos, testes e build. Rode antes de todo commit.
- `npm test`: testes da validação e da mensagem do formulário (`tests/`)
- `npm run test:navegador`: testes no Chrome (`tests/navegador/`), sobre o último build
- `npm run test:links` e `npm run test:desempenho`: links externos e Lighthouse
- `npm run format`: formata os arquivos

- `npm run preview`: serve `out/` como na Cloudflare, com os cabeçalhos, em http://localhost:8787 (rode `npm run build` antes)
- `npm run icones`: gera favicon e ícones a partir do logo
- `npm run imagens`: gera as fotos do site a partir de `imagens-originais/`

Resultados e limites dos testes em `docs/testes.md`. Publicação em `docs/publicacao.md`: cada push na
`main` publica o site, então nunca faça push sem pedido.

## Regras

1. **Nenhum texto, link ou dado fixo em componente.** Tudo vem de `src/content` ou `src/config`. O
   lint barra textos soltos.
2. **A identidade visual está em `src/app/globals.css`.** Mudança visível de layout, ordem ou texto
   precisa ser proposta e aprovada antes.
3. **Dados de contato reais ficam como estão.** O contato é só por WhatsApp e Instagram: o site não tem
   e-mail, por decisão do cliente.
4. **Nenhuma biblioteca nova sem perguntar.**
5. **Uma mudança por vez**, com commit próprio.
6. Links para fora do site usam `LinkExterno`.

## Adicionar uma foto em "Momentos"

1. Coloque a foto em `imagens-originais/`, com nome sem espaços nem acentos (ex.: `02-inauguracao.jpg`).
2. Rode `npm run imagens`.
3. Acrescente um item em `fotos`, em `src/content/momentos.ts`. Nome errado não compila.

## Segurança

- Cabeçalhos em `public/_headers` e redirecionamentos em `public/_redirects`.
- A Content-Security-Policy só aceita arquivos do próprio site. Para usar algo de fora (vídeo
  incorporado, analytics), libere o endereço exato ali e teste com `npm run preview`. O `npm run dev`
  não aplica os cabeçalhos.
- Nada de `style="..."` nem `<style>` no HTML: a CSP bloqueia e o build acusa erro.

## Formulário

Não envia nada a servidor: monta a frase e abre o WhatsApp da Lú com a mensagem pronta, e a pessoa
toca em enviar. Por isso não há Worker, Turnstile nem chaves. Ver `docs/decisoes.md`.

- Limpeza, regras e limites dos campos: `src/lib/formulario.ts`. Textos de erro: `src/content/contato.ts`.
- Se o site passar a guardar dados, usar cookies ou medir visitas, atualize junto a política de
  privacidade (`src/content/privacidade.ts`) e o aviso ao lado do botão.
