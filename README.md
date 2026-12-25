# sanderenjoyce-web

The Next.js site for `www.sanderenjoyce.nl`. It will replace the legacy PHP site page by page (SAN-85). It is not deployed yet.

## Run it

With Docker, from `../sanderenjoyce-dev` (see the README there): `docker compose up -d web` → http://localhost:8082

Without Docker (Node 24, API running on port 8081):

```bash
cp .env.example .env.local
npm ci
npm run dev
```

## Checks

`npm run lint`, `npm run typecheck` and `npm run build`; CI runs all three.
