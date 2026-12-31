# GitHub Repo Manager

![GitHub Repo Manager Banner](./banner.png)

A keyboard-first, server-secured **GitHub Fleet Control Plane** built with **Next.js 16**, **TypeScript**, **Better Auth**, and **shadcn/ui**. Audit up to 1,000 repositories, toggle visibility (`Public` / `Private`), archive or unarchive, download mirror backup scripts (`.sh`), and execute staged bulk deletions — with **zero database** and **zero tokens exposed to the browser**.

- **Live:** [githubrepo-remover-manager.vercel.app](https://githubrepo-remover-manager.vercel.app)
- **Author:** [rimubhai](https://rimubhai.dev) · [@rimubhai\_](https://x.com/rimubhai_)

![Dashboard Screenshot](./dashboard.png)

---

## Key Features

- **Unified Control-Plane Workbench (`/dashboard`):** Full-viewport `h-dvh` shell separated from marketing routes, with deep carbon obsidian (dark) and warm drafting paper (light) themes.
- **Virtualized at Scale:** Uses `@tanstack/react-virtual` to smoothly render 1,000+ repositories (`44px` compact desktop rows, spacious `76px` two-line mobile rows).
- **Smart Hygiene Presets:** One-click filtering for `All`, `Stale (> 1 yr)`, `0-star forks`, `Heavy (> 50 MB)`, `Empty (0 KB)`, `Portfolio gaps`, `Read-only`, `Archived`, `Public`, and `Private` — plus live language facets with GitHub color dots.
- **Bulk & Single Operations:**
  - Toggle **Public / Private** visibility with optimistic updates and rollback.
  - **Archive / Unarchive** repositories with one-click **Undo** toasts powered by [`next-toast`](https://github.com/rimubhai/next-toast).
  - **Staged Bulk Deletion** modal listing exact `owner/repo` targets, reclaimed storage, star warnings, a **Copy** button for the confirmation phrase, and a zero-server **`backup.sh`** (`git clone --mirror`) generator.
- **Slide-Over Inspector:** Click any repository to inspect metrics, metadata, branch, admin permissions, quick actions, and a scoped danger zone.
- **Keyboard-First & URL-Synced:** Filters sync to query params (`?preset=&q=&lang=&sort=`). Supports `j`/`k`, `x`, `Shift+Click` range select, `/`, `Enter`, `P`, `U`, `A`, `Backspace`, and `Esc`.
- **Live Interactive Sandbox (`/`):** Test selection, presets, visibility, archive, and the delete staging dialog on mock data before signing in.
- **Live GitHub API Quota:** Displays `X-RateLimit-Remaining / Limit` directly inside the telemetry ribbon.
- **JSON Export:** Download metadata backups of selected or filtered repositories.

---

## Security Architecture

- **Stateless Auth (No Database):** Uses **Better Auth** with encrypted `JWE` session cookies (`httpOnly`, `SameSite=Lax`, `Secure` in production) and `AES-256-GCM` encrypted OAuth account cookies.
- **Zero Client Token Exposure:** Every GitHub API request executes strictly inside Next.js Server Components and Route Handlers.
- **Hardened API Guard (`lib/github/guard.ts`):**
  - `Origin` / `Sec-Fetch-Site` CSRF protection on all mutating routes.
  - Per-user sliding-window rate limiting on mutations.
  - Strict **Zod** runtime validation (`owner/repo` regex, batch cap of 50).
- **Bounded Concurrency (`lib/github/batch.ts`):** Executes mutations with `concurrency = 5` and automatic `429` / `503` `Retry-After` backoff.
- **HTTP Security Headers (`next.config.ts`):** Configured with `CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.

---

## Getting Started

### Prerequisites

- Node.js 20+
- `pnpm`
- A [GitHub OAuth App](https://github.com/settings/developers)

### 1. Clone & Install

```bash
git clone https://github.com/rimubhai/githubrepo-remover-manager.git
cd githubrepo-remover-manager
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
GITHUB_ID=your_github_oauth_client_id
GITHUB_SECRET=your_github_oauth_client_secret
BETTER_AUTH_SECRET=your_generated_32_plus_char_secret
BETTER_AUTH_URL=http://localhost:3000
```

Generate `BETTER_AUTH_SECRET`:

```bash
openssl rand -base64 32
```

Set your GitHub OAuth App **Authorization callback URL** to:

```text
http://localhost:3000/api/auth/callback/github
```

For production, set `BETTER_AUTH_URL=https://your-domain.com` and update the GitHub callback URL accordingly.

### 3. Run Locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
pnpm dev        # Start dev server (Turbopack)
pnpm build      # Production build
pnpm start      # Start production server
pnpm typecheck  # Strict TypeScript check (tsc --noEmit)
pnpm lint       # Run ESLint
```

---

## Keyboard Shortcuts (`/dashboard`)

| Key             | Action                                                          |
| --------------- | --------------------------------------------------------------- |
| `/`             | Focus search bar                                                |
| `j` / `k`       | Move cursor down / up                                           |
| `x`             | Toggle selection on active row                                  |
| `Shift + Click` | Select a range of repositories                                  |
| `Enter`         | Open repository inspector                                       |
| `U`             | Make selected / inspected repos **Public**                      |
| `P`             | Make selected / inspected repos **Private**                     |
| `A`             | **Archive / Unarchive** selected / inspected repos              |
| `Backspace`     | Open deletion staging dialog                                    |
| `Esc`           | Blur search → close filters → close inspector → clear selection |

---

## Project Structure

```text
app/
├── layout.tsx                        # Geist + JetBrains Mono, ThemeProvider, <NextToast />
├── globals.css                       # Unified OKLCH tokens, .instrument-frame, patterns
├── (marketing)/                      # Navbar + Footer layout
│   ├── page.tsx                      # Editorial hero, live sandbox, security circuit, click delta
│   ├── privacy/page.tsx              # Auditable privacy & OAuth scope specification
│   └── terms/page.tsx                # Terms of service
├── (app)/                            # Full-viewport h-dvh workbench layout (no Footer)
│   └── dashboard/page.tsx            # Server auth check + initial repo & quota fetch
└── api/
    ├── auth/[...all]/route.ts        # Better Auth catch-all handler
    └── github/
        ├── repos/route.ts            # GET: paginated repo fetch + rate limit
        ├── visibility/route.ts       # PATCH: bulk/single public/private toggle
        ├── archive/route.ts          # PATCH: bulk/single archive/unarchive
        └── delete/route.ts           # POST: bulk/single permanent deletion

components/
├── dashboard/                        # DashboardShell, TelemetryRibbon, FacetSidebar, RepoTable,
│                                     # RepoRow, RepoInspector, FloatingActionDock, BulkDeleteDialog
├── landing/                          # RailSection, HeroWorkbench, InteractiveDemo, CapabilityGrid,
│                                     # SecurityCircuit, ClickDeltaCalculator, PreFlightFaq
└── ui/                               # shadcn/ui TSX primitives

hooks/                                # useRepoFilters, useRepoSelection, useRepoMutations
lib/
├── auth.ts                           # Better Auth stateless config
├── auth-client.ts                    # Better Auth React client
├── github.ts                         # Server-only GitHub REST operations
├── github/                           # guard.ts, validators.ts, batch.ts
├── language-colors.ts                # GitHub language colors & formatters
└── utils.ts                          # cn() helper
types/
└── github.ts                         # Shared strict TypeScript DTOs
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19
- **Language:** TypeScript 5.9 (strict mode)
- **Auth:** Better Auth (GitHub OAuth, stateless JWE + AES-256-GCM)
- **Validation:** Zod
- **UI:** Tailwind CSS v4, shadcn/ui, Radix UI, Lucide Icons
- **Virtualization:** `@tanstack/react-virtual`
- **Notifications:** [`next-toast`](https://github.com/rimubhai/next-toast)

---

## License

[Apache License 2.0](./LICENSE) — Copyright 2026 [rimubhai](https://rimubhai.dev).

## Contact

- **Website:** [rimubhai.dev](https://rimubhai.dev)
- **GitHub:** [@rimubhai](https://github.com/rimubhai)
- **X:** [@rimubhai\_](https://x.com/rimubhai_)
- **Email:** [rimux0x@proton.me](mailto:rimux0x@proton.me) · [rimu_mutasim@yahoo.com](mailto:rimu_mutasim@yahoo.com)
