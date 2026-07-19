# Caminho Cristão

Landing page de vendas dos Devocionais Caminho Cristão de 30 e 365 dias, construída com Next.js, TypeScript, Tailwind CSS, Framer Motion e Lucide Icons.

## Executar localmente

```bash
pnpm install
pnpm dev:vercel
```

## Validação

```bash
pnpm lint
pnpm test
pnpm build:vercel
```

## Produtos e checkouts

Preços, nomes e links da Kiwify ficam exclusivamente em `config/products.ts`. Edite esse arquivo quando precisar alterar uma oferta. Os componentes de compra leem essa configuração e abrem o checkout em uma nova aba.

## Promoção

Defina `promotionEndDate` em `config/site.ts` usando uma data ISO válida para ativar o contador. Quando o valor estiver vazio, a mensagem continua visível e nenhum contador é renderizado ou reiniciado.

## Meta Pixel

As funções `ViewContent`, `AddToCart` e `InitiateCheckout` estão em `lib/meta-pixel.ts`. Insira o script-base oficial do seu Pixel no layout; os eventos preparados passam a usar `window.fbq` automaticamente.

## Publicação na Vercel

1. Importe o projeto na Vercel.
2. Use o comando de build padrão do Next.js (`pnpm build:vercel`).
3. Opcionalmente defina `NEXT_PUBLIC_SITE_URL` com o domínio final para sitemap e metadados absolutos.

O projeto inclui SEO, Open Graph, sitemap, robots.txt, páginas legais, imagens comprimidas e layouts específicos para celular, tablet e desktop.
