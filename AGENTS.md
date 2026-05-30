# AGENTS.md

## Project Overview

Next.js 16 (App Router) + React 19 + TypeScript frontend for TaskFlow.
Uses shadcn/ui (radix-vega style), Tailwind CSS v4, NextAuth v5 (beta) for authentication.
Package manager: **npm**.

## Build / Dev / Lint / Test Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run start        # Start production server
```

**No lint, test, or typecheck scripts are currently configured.** There is no ESLint,
Prettier, or test framework (Jest/Vitest/Playwright) installed. If you add any of
these, wire them up as npm scripts.

To type-check manually:
```bash
npx tsc --noEmit
```

## Project Structure

```
src/
  @types/          # Custom type declarations (next-auth module augmentation, etc.)
  app/             # Next.js App Router pages and API routes
    api/auth/      # NextAuth API route handler ([...nextauth]/route.ts)
    dashboard/     # Dashboard page
    login/         # Login page + LoginForm component
  components/ui/   # shadcn/ui components only (button, card, input, label, etc.)
  lib/             # Utilities (auth.ts, utils.ts)
  providers/       # React context providers (session-provider, toast-provider)
```

- `proxy.ts` at root: re-exports auth config for middleware matcher.
- `components.json`: shadcn/ui configuration.
- Pages use **named function exports**; root `page.tsx` uses default export.
- No barrel/index.ts files. No `hooks/` directory yet.

## TypeScript

- **Strict mode enabled.** `tsconfig.json` has `"strict": true`.
- Target: ES2017. Module: esnext. Module resolution: bundler.
- Path alias: `@/*` maps to `./src/*`.
- Use `import type` for type-only imports (e.g., `import type { Metadata } from "next"`).
- Component props: prefer `interface Props { ... }`.
- Domain types: prefer `export type UserProfile = { ... }`.
- For UI component props, use `React.ComponentProps<"element">` pattern from shadcn/ui.

## Code Style & Naming

### Files
- Components: **kebab-case** `.tsx` (e.g., `login-form.tsx`, `session-provider.tsx`).
- Pages: `page.tsx` (Next.js convention).
- Utilities/types: **kebab-case** `.ts` (e.g., `auth.ts`, `utils.ts`).
- No `.js` files — everything is `.ts` or `.tsx`.

### Naming
- Components: **PascalCase** function declarations (`export function LoginForm()`).
- Pages: PascalCase function names (`export default function LoginPage()`).
- Callbacks/handlers: **camelCase** (`handleLogin`, `refreshAccessToken`).
- UI components from shadcn/ui use function declaration syntax.

### Imports (no enforced order, but follow this convention)
1. Third-party libraries (react, next, next-auth, shadcn, lucide, zod, etc.)
2. Local imports using `@/` alias (e.g., `import { cn } from "@/lib/utils"`)
3. Relative imports last (e.g., `import { LoginForm } from "./login-form"`)

### Formatting
- Double quotes for strings (consistent with shadcn/ui defaults).
- Semicolons: not used in some files (inconsistent). Follow the file you're editing.
- No trailing commas enforced. Match existing file conventions.

## Styling

- **Tailwind CSS v4** with `@import "tailwindcss"` syntax (new v4 style).
- Use the `cn()` utility from `@/lib/utils` to merge class names (clsx + tailwind-merge).
- Use `class-variance-authority` (CVA) for component variants.
- No CSS Modules, no styled-components. All styles are Tailwind utility classes inline.
- Dark mode: class-based (`.dark` class on `<html>`).
- Theme colors use oklch CSS variables defined in `globals.css`.

## Component Patterns

- Server Components by default. Add `'use client'` only when needed (hooks, event handlers, browser APIs).
- Providers wrap children in `layout.tsx`: `AuthProvider` then `ToastProvider`.
- shadcn/ui components live in `src/components/ui/`. Use `npx shadcn@latest add <component>` to add new ones.
- Prefer composition over prop drilling. Use React context for shared state.

## Authentication

- NextAuth v5 beta (`next-auth@5.0.0-beta.31`) with JWT strategy.
- Providers: Credentials (email/password) + Google OAuth.
- Access `auth()` in server components. Use `useSession()` from `next-auth/react` in client components.
- Token refresh via custom `refreshAccessToken` calling `NEXT_PUBLIC_API_URL`.
- Zod schemas validate credentials before auth calls.
- Session type augmented in `src/@types/next-auth.d.ts`.

## Error Handling

- Use try/catch in async functions. Log errors with `console.error` (not `console.log`).
- For user-facing errors, use `toast.error()` (react-toastify) or `sonner` toast.
- Throw proper `Error` instances, not plain objects or strings.
- No global error boundary is configured yet — consider adding one to `app/layout.tsx`.

## Key Libraries

| Library | Purpose |
|---------|---------|
| next (16.2.6) | Framework |
| react / react-dom (19.2.4) | UI |
| next-auth (5.0.0-beta.31) | Authentication |
| tailwindcss (v4) | Styling |
| shadcn/ui + radix-ui | Component library |
| lucide-react | Icons |
| class-variance-authority | Component variants |
| clsx + tailwind-merge | Class name utilities (via `cn()`) |
| zod | Runtime validation |
| react-toastify / sonner | Toast notifications |
| next-themes | Dark mode |
| babel-plugin-react-compiler | React Compiler (enabled) |

## Environment Variables

Defined in `.env` (loaded by Next.js):
- `AUTH_SECRET` — NextAuth secret
- `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` — Google OAuth credentials
- `NEXT_PUBLIC_API_URL` — Backend API base URL (default: `http://localhost:3333/api`)

**Do not commit secrets.** Use `.env.local` for local overrides.

## Notes for Agents

- This is an early-stage project (~20 source files). Many conventions are still flexible.
- There are no tests, no linter, no formatter configured. If you add infrastructure, document it here.
- React Compiler is enabled — avoid patterns that break React Compiler assumptions (no imperative handle mutations, etc.).
- The `proxy.ts` file at root is not standard middleware. It re-exports auth config.
- NextAuth v5 beta API may differ from stable v4 docs. Check `src/lib/auth.ts` for actual usage.
