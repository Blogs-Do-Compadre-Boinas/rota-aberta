# rota-aberta

Portal editorial da **Compadre Boinas**, feito em Astro (PT, EN, DE, NL, ES).

- Publicacao: Cloudflare Pages (projeto `rota-aberta`)
- Site: https://rota-aberta.pages.dev
- Codigo: https://github.com/Blogs-Do-Compadre-Boinas/rota-aberta

## Desenvolvimento

```
npm install
npm run dev
```

## Build

```
npm run build
```

## Publicar

```
.\publicar.ps1
```

O script faz `npm run build` e `wrangler pages deploy dist --project-name=rota-aberta`.