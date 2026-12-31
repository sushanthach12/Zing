> When to open this file: an import crosses a folder boundary, or lint says it may not.

# Architecture

## Who may import what

| Folder | May import | Never |
| --- | --- | --- |
| `domain/` | `domain/` | anything else, including React and `lib/` |
| `data/` | `domain/`, `lib/` | `di/`, `server/`, `components/`, `app/` |
| `di/container.ts` | everything server-side | request data: it is shared by all users |
| `di/browser.ts` | browser-safe parts of `data/` | anything marked `server-only` |
| `server/` | `di/container`, `domain/`, `lib/` | `components/` |
| `components/` | `di/browser` (hooks only), `domain/`, `lib/`, `store/`, other features' `index.ts` | `data/`, `server/`, `di/container` |
| `components/shared`, `ui`, `icons` | each other, `domain/`, `lib/` | any feature |
| `app/` | feature indexes, `di/container`, `server/` | feature internals |

`eslint.config.mjs` enforces these. The one deliberate exception is `app/api/pusher/auth`, which uses `pusherServer` directly to sign channel access.

```ts
// ✅ in a hook
import { chatApi } from "@/di/browser";
// ❌ in a hook
import { chatApi } from "@/data/api/chat-api";

// ✅ in the shell feature
import { UserAvatar } from "@/components/users";
// ❌
import { UserAvatar } from "@/components/users/components/user-avatar";
```

## When a rule needs an exception

Use a single-line `eslint-disable-next-line` with the reason after `--`. See `lib/logger.ts`.

## Checklist

- [ ] `pnpm lint` passes with no new disables
- [ ] Server-only files start with `import "server-only"`
