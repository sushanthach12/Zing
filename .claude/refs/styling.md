> When to open this file: choosing a colour, size or space.

# Styling

Tailwind v4, configured in `src/app/globals.css`. There is no `tailwind.config`.

## Colour

Tokens come from the logo. Use the token, never a raw colour.

| Token | Use |
| --- | --- |
| `primary` | Main action, own messages, selected icon, landing page ground |
| `accent` | Hover and the selected row |
| `secondary` | Other people's messages |
| `avatar` | Initials behind a missing photo |
| `surface` | Empty chat area, sign-in ground |
| `muted-foreground` | Times, previews, hints |
| `success` / `destructive` | Online / errors and deleting |

White at reduced opacity is allowed on the blue landing ground, which has no token of its own.

There is one light theme. `globals.css` ties `dark:` classes to a `.dark` class that is never set, so they do not follow the operating system.

## Type

Inter throughout, with `0.01em` letter spacing set on `body`. Only landing page headings are tighter. App screens: page title `text-xl`, dialog title `text-lg`, body `text-sm`, message text 15px, times `text-xs`. Only the landing page goes larger. Labels and buttons are `font-semibold`.

## Space

| Where | Value |
| --- | --- |
| Header height | `h-16`, the same in every column |
| List column | `px-5` title, `px-3` rows, `p-2` inside a row |
| Fields in a form | `gap-5`, label to input `gap-2` |
| Messages | `mt-1` from the same person, `mt-5` when the person changes |

```tsx
// ✅
<p className="text-muted-foreground text-sm">
// ❌
<p className="text-[13px] text-gray-500">
```

Use `cn()` when classes are conditional.

## Checklist

- [ ] No raw colours
- [ ] Checked at 390px and 1440px wide
- [ ] Text contrast is at least 4.5:1
