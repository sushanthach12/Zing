> When to open this file: adding behaviour and unsure which existing shape it should follow.

# Patterns in use

**Repository.** Hides the database. `createUserRepository(prisma)` satisfies `IUserReader`, `IUserProfileWriter` and `IUserAccountStore`; each use-case asks only for the part it needs. Over-applied when it holds rules: those belong in a use-case.

**Use-case factory.** `createSendMessage({ conversations, messages, realtime })` returns the function to call. One action per file. Not needed for a plain read with no rule: pages call `container.users.listOthers` directly.

```ts
// ✅ dependencies come in
createSendMessage({ conversations, messages, realtime });
// ❌ dependencies are reached for
import { prisma } from "@/data/prisma-client"; // inside domain/
```

**Mapper.** Turns outside data into entities, in one place per direction: `conversation.mapper.ts` for database rows, `conversation-wire.mapper.ts` for JSON.

**Result.** For failures the caller must handle. Do not return a `Result` that can never fail.

**Composition root.** `di/container.ts` on the server, `di/browser.ts` in the browser.

**Rule of three.** Duplicate twice, share on the third. No interface for something with one implementation and no test fake.

## Checklist

- [ ] Follows an existing shape, or says why not
- [ ] No abstraction without a second use
