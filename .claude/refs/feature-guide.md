> When to open this file: adding a feature, or deciding whether code belongs in a template or a view.

# Feature guide

## Template or view

| | Template | View |
| --- | --- | --- |
| Holds state, calls hooks | yes | no |
| Reads stores or context | yes | no |
| Renders markup | only other components | yes |
| `"use client"` | yes, when it has state | not needed |

`conversations` shows the whole shape: `conversation-template.tsx` owns the messages, open dialogs and form; `message-list-view.tsx`, `composer-view.tsx` and the rest receive props.

```tsx
// ✅ template passes a ready value
<ConversationHeaderView title={title} status={status} … />

// ❌ view digs through the data itself
<h1>{conversation.users.find((u) => u.id !== me.id)?.name}</h1>
```

`UserAvatar` reads the presence store itself. It is a component, not a view, and passing presence through every list would be worse.

## Public index

Export templates and components that other features use. Never export hooks that only this feature needs, or its views (`ConversationNotFound` is exported because a page renders it).

## Checklist

- [ ] Same feature name in `components/`, `domain/`, `data/` and `test/`
- [ ] Views have no hooks for data
- [ ] Loading, empty and error states exist
- [ ] Only `index.ts` is imported from outside
