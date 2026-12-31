> When to open this file: adding or moving a route.

# Routes

| Path | File | Who |
| --- | --- | --- |
| `/` | `(marketing)/page.tsx` | Signed out: landing page. Signed in: goes to `/conversations` |
| `/sign-in`, `/sign-up` | `(auth)/` | Signed out. Signed in: goes to `/conversations` |
| `/conversations` | `(chat)/conversations/` | Signed in |
| `/conversations/[conversationId]` | same | Members of that chat |
| `/users` | `(chat)/users/` | Signed in |

`(chat)/layout.tsx` renders the shell. Each section's `layout.tsx` loads its list, so the list stays put while chats change.

## What a page does

Checks the session, reads params, loads data, renders one template.

```tsx
// ✅
const user = await verifySession();
const result = await container.getConversation(user.id, conversationId);
// ❌ trusts the layout or proxy to have checked
const result = await container.getConversation(userIdFromUrl, conversationId);
```

Layouts are not re-run on every navigation, so a page must not rely on its layout's session check.

## proxy.ts

Redirects visitors with no session cookie away from `/users` and `/conversations`. It does not send signed-in people away from `/sign-in`: the pages do that after confirming the account still exists, which avoids a redirect loop for deleted accounts.

## Checklist

- [ ] The page calls `verifySession()` itself
- [ ] New private paths are in the `proxy.ts` matcher
- [ ] The page sets a title
