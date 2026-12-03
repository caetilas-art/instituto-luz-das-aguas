# Instituto Luz das Águas

Landing page institucional do **Instituto Luz das Águas** (Perus, São Paulo - SP), liderado pela Mestra Bruna.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide React

## Rodando localmente

```bash
npm install
npm run dev
```

Build de produção: `npm run build` · Lint: `npm run lint`

## Estrutura

- `src/app/layout.tsx` — fontes, metadata (SEO/OpenGraph) e JSON-LD (`NGO`)
- `src/app/page.tsx` — composição das seções
- `src/components/` — Header, Hero, MestraMulheres, Saberes, Direitos, Frentes (+ Gallery/lightbox), Colabore, Footer
- `src/lib/site.ts` — contatos, endereço, PIX e URL do site
- `src/lib/images.ts` — imagens e textos alternativos da galeria
- `public/images/` — fotos e cartazes oficiais

## Deploy (Vercel + domínio Hostinger)

1. Importe o repositório na Vercel (framework detectado automaticamente).
2. Em *Settings → Environment Variables*, defina `NEXT_PUBLIC_SITE_URL` com o domínio final (ex.: `https://www.seudominio.org.br`) — usado em canonical, OpenGraph, sitemap e JSON-LD.
3. Em *Settings → Domains*, adicione o domínio e copie os registros DNS indicados (A / CNAME) para o painel DNS da Hostinger.
