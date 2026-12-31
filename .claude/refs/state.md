> When to open this file: something on screen must change after an action or a live event.

# State

## Where state goes

| State | Home |
| --- | --- |
| Loaded with the page | Server Component → template prop |
| Messages and conversation list, then live | `useMessages`, `useConversationList` |
| Who is online | `store/use-presence-store.ts` |
| Signed-in user | `useCurrentUser()` |
| Open dialogs, form values | the template |

Never put tokens or server records in Zustand.

## Mutations

Use React Query's `useMutation`. Failures show a toast from `lib/query-client.ts`, so do not add another.

## Realtime

| Channel | Events |
| --- | --- |
| The user's email | `conversation:new`, `conversation:update`, `conversation:delete` |
| The conversation id | `messages:new`, `message:update` |
| `presence-messenger` | who is online |

- Bind handlers on the channel, not on the client. Client-wide handlers receive events from every channel.
- A sent message arrives twice: from the API and from Pusher. `upsertMessage` keeps one copy.

```ts
// ✅
setMessages((current) => upsertMessage(current, message));
// ❌ shows it twice
setMessages((current) => [...current, message]);
```

## Checklist

- [ ] Effects unbind and unsubscribe
- [ ] Payloads are parsed with zod
- [ ] The same event twice changes nothing
