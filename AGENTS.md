<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Wizlet website conventions

- Copy that describes the app must match the app: check `wizlet/` and `wizlet_backend/` before claiming a feature. Languages and fact topics live in `lib/site.ts`; keep them in step with the app.
- The legal pages describe real data handling (backend migrations, the services used). Change them when that changes, and bump `site.legalUpdated`.
- No `new Date()` or other per-request values in pages: `cacheComponents` is on and every page should stay static.
- Brand: Highlighter palette tokens in `app/globals.css` (`ink`, `paper`, `marker`…), yellow only as a fill with ink on it.
