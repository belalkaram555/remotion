# JSON Motion Studio

A JSON-to-video generator where users paste a structured VideoSpec JSON, validate it, preview it live, and render it to MP4 using Remotion.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/json-motion-studio run dev` — run the frontend (port varies)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `STORAGE_PATH` — where rendered files are saved (default: `./public/renders`)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, shadcn/ui, Monaco Editor, framer-motion, wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- Video: @remotion/player (browser preview), @remotion/renderer (server-side MP4 output)
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/` — DB schema (videoProjects, renderJobs tables)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/api-server/src/lib/renderer.ts` — Remotion render worker logic
- `artifacts/json-motion-studio/src/pages/` — Frontend pages
- `artifacts/json-motion-studio/src/lib/` — VideoSpec Zod schema, JSON templates

## Architecture decisions

- Rendering runs in-process on the Express server (no separate BullMQ worker needed for MVP). Falls back to simulation if @remotion/bundler/@remotion/renderer are not installed.
- VideoSpec validated on both client (Zod in browser) and server (Zod from codegen).
- Render jobs stored in PostgreSQL; frontend polls `GET /api/jobs/:id` every 3s to update progress.
- Static render outputs served from Express at `/renders/*`.

## Product

- Landing page with hero and JSON preview illustration
- Dashboard with stats (total projects, renders, active/failed jobs) + recent project grid
- Generator: split-pane Monaco JSON editor + live video preview with Zod validation
- 5 built-in JSON templates (Travel Arabic, Product Promo, Corporate, Social Media, Educational)
- Jobs page: render job table with real-time progress bars
- Settings page

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- @remotion/renderer requires Chromium + ffmpeg. On Replit, the renderer falls back to simulation mode (writes a JSON preview file). To enable real MP4 rendering, install @remotion/bundler and @remotion/renderer on the api-server and ensure Chromium is available.
- Always run `pnpm run typecheck:libs` before `pnpm --filter @workspace/api-server run typecheck` when DB schema changes.
- Monaco editor requires `@monaco-editor/react` installed on the frontend package.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
