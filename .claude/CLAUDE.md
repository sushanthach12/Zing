# Zing: real-time chat for friends and family

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind v4 + shadcn/ui · Prisma 6 + MongoDB · NextAuth 4 · Pusher · Cloudinary · React Query · Zustand · pnpm 11 · Node 22+

This file is the always-loaded map. It says where things are and which reference to open; it does not repeat them.

## What this system is

People message each other directly or in groups, send photos, and see who is online and who has read a message. Product facts and the claims that must not be made are in [PRODUCT.md](../PRODUCT.md).

## Architecture at a glance

```
Reading a page
  proxy.ts (redirect if no cookie) → page/layout: verifySession() → di/container → use-case or repository → MongoDB
                                                   └→ *-template (state) → *-view (props only)
Doing something
  view → template → hook → di/browser: chatApi (fetch) → app/api route: requireUser() → use-case → repository
                                                                                          └→ Pusher → hooks update the screen
```

## Feature anatomy

Features: `auth`, `conversations`, `marketing`, `shell`, `users`. Each lives in `src/components/<feature>/`:

| Folder | Holds |
| --- | --- |
| `templates/` | State, hooks, callbacks. No markup beyond composing views |
| `views/` | Markup from props. No fetching, no stores |
| `components/` | Small pieces the views share |
| `hooks/` | React Query mutations and realtime subscriptions |
| `lib/` | Pure helpers |
| `index.ts` | The only file other features may import |

The same feature names appear under `src/domain/{entities,interfaces,use-cases}/`, `src/data/{repositories,mappers}/` and `test/`.

## Commands

| Command | Does |
| --- | --- |
| `pnpm install` | Install and generate the Prisma client |
| `pnpm dev` / `pnpm build` / `pnpm start` | Run or build |
| `pnpm test` | All unit tests, one worker |
| `pnpm test path/to/file.test.ts` | One test file |
| `pnpm lint` / `pnpm typecheck` | Checks |
| `pnpm verify` | Everything, in order |

Run Node tasks one at a time. Parallel ones have exhausted memory on the development machine.

## The non-negotiable rules

1. `domain/` imports only `domain/`, so rules can be tested without a framework.
2. Every page, layout and API route checks the session itself; `proxy.ts` is only an early redirect and can be bypassed.
3. Every conversation use-case checks membership, because ids can be guessed or shared.
4. Database rows leave `data/` only through a mapper or `USER_SELECT`, so password hashes cannot leak.
5. HTTP goes through `requestJson` (native `fetch`). Do not add axios.
6. Realtime and API payloads are parsed with zod, because JSON turns dates into strings.
7. Views take props only, so they can be tested and reused.
8. Icons come from `@/components/icons` (Pikaicons), so the app has one icon style.
9. `process.env` is read only in `lib/env/`, so a missing variable fails at startup.
10. Tests live in `test/`, never in `src/`.

## Adding a feature

Entity → port → use-case and its test → mapper → repository → wire it in `di/container.ts` → API route → `chatApi` method → hook → view → template → export from `index.ts` → page.

## Before making changes

Read the target → find the feature that owns it → open the matching reference → change it → update its test → `pnpm verify`.

## References

| If the task is… | Open |
| --- | --- |
| Naming, file layout, TypeScript, errors | `refs/coding-standards.md` |
| Anything that crosses a layer or feature | `refs/architecture.md` |
| Adding or restructuring a feature | `refs/feature-guide.md` |
| Choosing how to model new behaviour | `refs/patterns.md` |
| Repositories, use-cases, wiring, mappers | `refs/data-layer.md` |
| Realtime, mutations, where state lives | `refs/state.md` |
| Colours, type, spacing | `refs/styling.md` |
| Building or changing a UI component | `refs/design-system.md` |
| Routes, layouts, metadata, proxy | `refs/directory.md` |
| API endpoints and environment variables | `refs/api.md` |
| Sessions, passwords, user input, secrets | `refs/security.md` |
| Versions, tooling, build errors | `refs/stack.md` |
| Writing or moving tests | `refs/testing.md` |

## Maintenance

When a change makes a reference wrong, update it in the same commit. A stale reference is worse than none, because it is trusted.
