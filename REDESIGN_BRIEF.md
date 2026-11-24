# SAAT (`saattype.com`) — Redesign & English Version Brief

## Workspace & Deployment Info
- **Local repo**: `/Users/jessonlam/overmind/Code/saattype`
- **GitHub remote**: `https://github.com/Siukinlam/SAAT` (default branch `master`, local Git identity `Siukinlam`)
- **Hosting platform**: Cloudflare Workers via `vinext` + `@cloudflare/vite-plugin` + `cf`
- **Cloudflare Account ID**: `73960f67f7fb6b1699927da80cfc11fd`
- **Worker name**: `saattype` (`https://saattype.artificialists-edge.workers.dev`)
- **Custom domains**: `saattype.com`, `www.saattype.com` (Zone ID: `4502ba6cac1fc59e1de2a7c25feb4f68`)

## Key Commands
```bash
npm run dev:vinext      # Local Vite + vinext dev server (http://localhost:3001)
npm run build:vinext    # Production build into .cloudflare/
npm run start:vinext    # Local workerd preview
npm run deploy:vinext   # Build and deploy to Cloudflare Workers via cf
```

## Current Application State
- **Stack**: Next.js 16 App Router (`vinext` runtime), React 19, TypeScript, Tailwind CSS v4, `lucide-react`.
- **Pages**:
  - `/` (`src/app/page.tsx`) — Landing page (`Hero`, `TypeShowcase`, `HowItWorks`, CTA)
  - `/test` (`src/app/test/page.tsx`) — Assessment flow (`src/lib/questions.ts`, `src/lib/saat-engine.ts`)
  - `/result/[type]` (`src/app/result/[type]/page.tsx`) — 16-type result page with radar chart, dimension bars, recommendations, payment modal, full report
  - `/admin` (`src/app/admin/page.tsx`) — Admin approval page
- **API Routes** (`src/app/api/**`):
  - `POST /api/generate-report` — Uses `DEEPSEEK_API_KEY` when configured; currently falls back to `template` report because Vercel secrets were not migrated yet.
  - `/api/admin/*`, `/api/alipay/*`, `/api/generate-code`, `/api/verify-code`, `/api/wx-callback` — Payment/code endpoints (note: `ADMIN_KEY`, `CODE_SECRET`, `ALIPAY_*`, `WX_TOKEN`, `WECOM_WEBHOOK_KEY`, `DEEPSEEK_API_KEY` are not configured as Cloudflare Secrets yet).
- **Content**: Currently Chinese-only (`lang="zh-CN"`), oriented toward Chinese middle/high school subject & college major selection, with mixed copy discrepancies (e.g., landing says "60道题 / 5分钟" in some places and "20道题 / 3分钟" in metadata/README).

## Redesign Objectives (For Next Session)
1. **Complete visual & UX overhaul**: Replace the current generic/dated landing and assessment UI with a modern, high-craft web design (stronger typography, clearer visual hierarchy, polished interactive 16-type exploration and result presentation).
2. **English version**: Deliver a complete, natural **English version** of the product (clarify with Jesson at the start of the new session whether the site should be **English-first with EN/ZH toggle** or **English-only**, and confirm target audience/positioning beyond Chinese gaokao subject selection).
3. **Copy & feature cleanup**:
   - Align question count/duration copy with the actual quiz in `src/lib/questions.ts`.
   - Confirm which payment/AI report flows to keep, redesign, or remove, and configure any needed Cloudflare Secrets (`cf workers secret` / `cloudflare.config.ts`) before deploying updates with `npm run deploy:vinext`.
   - Note: Keep `src/app/` compatible with `vinext` and `cloudflare.config.ts` (`compatibilityFlags: ["nodejs_compat"]`). Do not deploy to Vercel.
