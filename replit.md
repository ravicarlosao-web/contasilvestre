# Consultoria Financeira

A financial consulting website (React/Vite) with an Express 5 API backend and PostgreSQL database.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Vercel Deployment

**Files:**
- `vercel.json` — root Vercel config (build command, output dir, rewrites)
- `api/index.ts` — serverless function that wraps the Express app for Vercel
- `.vercelignore` — excludes Replit-specific and unnecessary files

**Deploy steps:**
1. Push the repo to GitHub (or connect directly on vercel.com)
2. Import the project on [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects `vercel.json` — no extra settings needed in the dashboard
4. Set environment variables in the Vercel dashboard → Settings → Environment Variables:
   - `DATABASE_URL` — Postgres connection string (required for the API + DB)
5. Click **Deploy**

**How it works:**
- Frontend (`artifacts/consultoria-financeira`) builds with Vite and is served as a static site
- API (`artifacts/api-server`) runs as a Vercel serverless function at `/api/*`
- SPA routing works via the `/index.html` rewrite fallback in `vercel.json`
- `BASE_PATH=/` and `PORT=5173` are injected inline in the build command (required by vite.config.ts)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
