# sanderenjoyce-web

The Next.js site for `www.sanderenjoyce.nl`. It will replace the legacy PHP site page by page (SAN-85). It will first run on the test subdomain `web.sanderenjoyce.nl` (SAN-124): see `docs/deploy.md`.

## Run it

With Docker, from `../sanderenjoyce-dev` (see the README there): `docker compose up -d web` → http://localhost:8082

Without Docker (Node 24, API running on port 8081):

```bash
cp .env.example .env.local
npm ci
npm run dev
```

## Login

The whole site is behind login (SAN-24, SAN-123). `src/proxy.ts` sends visitors without a session cookie to `/inloggen`; `login()` in `src/lib/auth.ts` gets a token from the API and keeps it in an httpOnly cookie for 3 days since the last visit. Get data with `apiGet()` from `src/lib/api.ts`: when the API refuses the token, the visitor logs in again and returns to the same page.

The API counts failed logins per IP address, so on a server the address of Next.js must be in the API's `TRUSTED_PROXIES`, and the web server in front must add the visitor's address to `X-Forwarded-For`.

## Checks

`npm run lint`, `npm run typecheck` and `npm run build`; CI runs all three.
