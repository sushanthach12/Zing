> When to open this file: touching the database, a use-case, or the wiring between them.

# Data layer

## Adding an operation

1. Add the method to a port in `domain/interfaces/<feature>/`.
2. Implement it in `data/repositories/<feature>/`.
3. Write the use-case, taking the port as a dependency.
4. Add it to `container` in `di/container.ts`.
5. Teach the fake in `test/support/fakes/` the same method.

## Never select whole users

```ts
// ✅
include: { sender: { select: USER_SELECT } }
// ❌ returns hashedPassword
include: { sender: true }
```

`findWithPassword` is the one method that reads the stored password. Only the auth use-cases may call it.

## Facts about the stored data

- Direct chats store `isGroup` as null or leave it out. `toConversation` turns that into `false`.
- A direct chat is matched by its exact pair of `userIds`, in either order.
- A malformed id makes Prisma throw, so `findById` checks the format first and returns null.
- The conversation list loads only the newest message of each chat.

## Realtime publishing

Ports publish after the write succeeds. A failed publish is logged and never fails the request, because the data is already saved.

## Checklist

- [ ] No Prisma outside `data/` and `server/auth-options.ts`
- [ ] Users are selected with `USER_SELECT`
- [ ] Membership is checked before reading or writing a conversation
- [ ] Nothing about the current user is stored in `container`
