@AGENTS.md

# www.sanderenjoyce.nl (Next.js)

The new frontend (Next.js App Router, TypeScript, Tailwind) for `sanderenjoyce.nl`. Data comes from the Laravel API in `../api.sanderenjoyce.nl`; its `CLAUDE.md` describes the endpoints. The legacy PHP site is in `../sanderenjoyce.nl`.

- **Page by page** (SAN-85): games come first (SAN-118). No Bootstrap or old CSS here, only Tailwind (SAN-50).
- **API calls only from the server** (SAN-24): the browser never calls the API and never sees the token. Use `src/lib/api.ts`, which is `server-only`.
- **Configuration** in environment variables, read on the server, without `NEXT_PUBLIC_`. Document new ones in `.env.example` and set them in `../sanderenjoyce-dev/docker-compose.yml`.
- `cacheComponents` is on: anything that depends on the request needs a `<Suspense>` boundary.
- Text on the site is Dutch; code, comments and docs are English.
- Run `npm run lint`, `npm run typecheck` and `npm run build` before pushing. In Docker: `docker compose exec web npm run lint` from `../sanderenjoyce-dev`.
