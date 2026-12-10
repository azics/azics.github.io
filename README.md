# azics.uz

Static Astro site for AZICS: products (Mehmonly, lnkr, Pulify), custom development, contacts.
Languages: English at `/`, Russian at `/ru/`, Uzbek (Latin) at `/uz/`. Copy lives in `src/i18n/*.ts`, links in `src/data/site.ts`.

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # -> dist/
```

Deploy: Cloudflare Workers static assets (`wrangler.jsonc`), build `npm run build`, deploy `npx wrangler deploy`, Node 22.

The previous CV site is still on the `main` branch.
