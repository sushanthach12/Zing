> When to open this file: writing, moving or fixing a test.

# Testing

Vitest with Testing Library. Tests sit in `test/`, following the path of what they test; closely related use-cases share one file. `pnpm check:test-location` fails if a test appears in `src/`.

| Test | Checks |
| --- | --- |
| Use-cases | Rules, against the fakes |
| `auth.test.ts` | bcrypt, and moving old passwords over |
| `fetch-http-client.test.ts` | Statuses become the right errors |
| View tests | What appears, from props alone |

## Fakes, not mocks

`test/support/fakes/in-memory-chat.ts` keeps data in memory and records realtime events. It also has `buildUser`, `buildMessage` and `buildConversation`.

```ts
// ✅ checks what happened
expect(chat.store.messages).toHaveLength(0);
// ❌ checks how
expect(repository.create).not.toHaveBeenCalled();
```

`src/` imports as `@/`, helpers as `@test/`. `src/` never imports `@test/`. Tests that need Node instead of a browser start with `// @vitest-environment node`.

## Not covered by automated tests

Live delivery through Pusher, Cloudinary uploads and Google sign-in need real accounts. Check them by hand after changing them.

## Checklist

- [ ] A failing case is tested, not only the working one
- [ ] The test fails when the behaviour is broken
