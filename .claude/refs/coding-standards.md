> When to open this file: naming something, creating a file, or deciding how to report an error.

# Coding standards

## File names

Kebab-case, with a suffix for the role.

| Role | Example |
| --- | --- |
| Use-case | `send-message.use-case.ts` |
| Port | `user-repository.interface.ts` |
| Repository | `user-repository.ts` (named for what it stores, not the tool behind it) |
| Mapper | `conversation.mapper.ts` |
| Template / view | `conversation-template.tsx` / `composer-view.tsx` |
| Hook | `use-messages.ts` |

- ✅ `createUserRepository` in `user-repository.ts`
- ❌ `createPrismaUserRepository` in `prisma-user.repository.ts`

## Exports

Named exports everywhere. Default exports only where Next requires them: `page`, `layout`, `loading`, `error`, `not-found`, config files.

## TypeScript

- No `any`. Use `unknown` for outside data, then parse it.
- `readonly` on entities, props and ports.
- Array access can be `undefined` (`noUncheckedIndexedAccess`). Handle it; do not silence it.

```ts
// ✅
channel.bind(REALTIME_EVENTS.messageCreated, (payload: unknown) =>
  receive(messageSchema.parse(payload)));

// ❌ createdAt is really a string here
channel.bind("messages:new", (message: Message) => receive(message));
```

## Errors

| Situation | Do |
| --- | --- |
| Expected failure in a use-case | Return `err(notFoundError())` |
| Expected failure in a route | `unwrap(result)` or throw a `DomainError`; `handleApi` picks the status |
| Failure in the browser | Let the mutation fail; `lib/query-client.ts` shows the toast |
| Bug or outage | Throw. It is logged, and the user sees a generic message |

`DomainError.message` is shown to users. Write it for them.

## Comments

Say why, not what. Exported functions get a one-line JSDoc.

## Checklist

- [ ] Name says the role, not the library
- [ ] No `any`, no unparsed outside data
- [ ] Error messages make sense to a user
