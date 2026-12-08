# Project Rules: Liquid Glass Currency Converter

## 1. Tech Stack
- Framework: Next.js (App Router) + TypeScript (strict mode)
- Styling: Tailwind CSS only (custom glassmorphism utilities allowed in `globals.css`)
- Icons: `lucide-react`
- Data source: Free mid-market API (`https://open.er-api.com/v6/latest/USD`) with fallback to `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json`
- PWA: Web App Manifest + iOS Apple Web App meta tags

## 2. Folder Structure
- `src/app/` — pages, layout, global styles, and API route handlers (`src/app/api/rates/route.ts`)
- `src/components/ui/` — reusable Liquid Glass UI primitives (`GlassCard.tsx`, `GlassButton.tsx`)
- `src/components/converter/` — converter business components (`ConverterPanel.tsx`, `CurrencySelect.tsx`, `QuickRates.tsx`)
- `src/lib/` — pure utilities, formatting, and API fetching (`rates.ts`, `format.ts`)
- `src/types/` — shared TypeScript types (`currency.ts`)

## 3. Code Style & UI Rules
- Component files must use `PascalCase.tsx`; utility files must use `kebab-case.ts`.
- Use named exports (`export function ...`) everywhere except Next.js system files (`page.tsx`, `layout.tsx`, `route.ts`).
- Strict TypeScript: never use `any`. Explicitly type all props and API responses.
- Never use inline `style={{}}` for colors, borders, or blur — use Tailwind classes or CSS variables from `globals.css`.
- All UI labels, tooltips, and error messages must be in Russian.
- Format numbers with space thousand separators (e.g., `12 850.50`).

## 4. Do Not Touch
- Never modify `.env`, `.env.local`, or `next.config.*` without explicit user permission.
- Never modify `public/manifest.json` or `src/app/api/rates/route.ts` when working on UI-only tasks.
- Never install additional npm packages without asking first.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
