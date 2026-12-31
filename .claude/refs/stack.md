> When to open this file: upgrading something, or a build or tool misbehaves.

# Stack

## Held back on purpose

| Package | At | Why |
| --- | --- | --- |
| `prisma`, `@prisma/client` | 6.19 | 7 has no MongoDB support; 8 has it only in Early Access |
| `typescript` | 6.0 | `typescript-eslint` does not support 7 yet |
| `eslint` | 9 | Matches what `eslint-config-next` is used with here |
| `next-auth` | 4 | Same sessions and database shape as before the upgrade |

Keep `next` and `eslint-config-next` on the same version, and `prisma` and `@prisma/client` too.

## Things that have caught us

- Next 16 uses `proxy.ts`, not `middleware.ts`, and has no `next lint`.
- `next-cloudinary` 7 has no `onUpload`. Use `onSuccess`.
- Next can write an `AGENTS.md` during `next dev`. `agentRules`, `agentFeedback` and `agentUpgrade` are off in `next.config.ts`.
- `NEXT_PUBLIC_` values are fixed at build time. Rebuild after changing one.
- Builds validate environment variables, so CI needs them set.
- pnpm blocks install scripts. A new package that needs one must be listed in `pnpm-workspace.yaml`.
- `experimental.cpus` limits build workers, to protect memory.
- pusher-js causes an "unload is not allowed" console notice in Chrome. It is harmless.

## Checklist

- [ ] `pnpm verify` passes after an upgrade
- [ ] `pnpm-lock.yaml` is committed with it
