> When to open this file: choosing a colour, size or space.

# Styling

Tailwind v4, configured in `src/app/globals.css`. There is no `tailwind.config`.

## Colour

Tokens come from the logo. Use the token, never a raw colour.

| Token                     | Use                                                                                                                                             |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `primary`                 | Main action, own messages, wide-screen navigation and landing page ground                                                                       |
| `primary-strong`          | Hover on `primary`; blue text on a tinted ground                                                                                                |
| `accent`                  | Neutral grey for the open chat; at 60% for row hover. The active navigation item is white on the blue rail, and `primary` text on the phone bar |
| `background`              | Lists, panels and other people's messages                                                                                                       |
| `secondary`               | Quiet bands, such as the landing page footer                                                                                                    |
| `avatar-1` to `avatar-8`  | Ground behind white initials. `avatarColor()` picks one per person from their email                                                             |
| `surface`                 | Ground behind messages, search boxes, sign-in                                                                                                   |
| `muted-foreground`        | Times, previews, hints                                                                                                                          |
| `success` / `destructive` | Online / errors and deleting                                                                                                                    |

White at reduced opacity is allowed on the blue landing ground, which has no token of its own.

There is one light theme. `globals.css` ties `dark:` classes to a `.dark` class that is never set, so they do not follow the operating system.

## Type

Inter throughout, with `0.01em` letter spacing set on `body`. Only landing page headings are tighter. App screens: page title `text-xl`, dialog title `text-lg`, body `text-sm`, message text 15px (16px on phones), names in lists 15px, times `text-xs`. Only the landing page goes larger. Weights: 700 page titles and unread names, 600 names, labels and buttons, 400 everything read.

Big monitors: `globals.css` raises the root size to 112.5% from 1696px and 125% from 2400px, so use rem-based classes, never `px` values.

## Space

| Where            | Value                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------- |
| Header height    | `h-16`, the same in every column                                                      |
| List column      | `px-5` title, `px-3` rows, `p-2.5` inside a row                                       |
| Columns          | Rail `w-20`, list `w-80`, details `w-80` from `xl`; messages at most `max-w-4xl` wide |
| Fields in a form | `gap-5`, label to input `gap-2`                                                       |
| Messages         | `mt-1` from the same person, `mt-6` when the person changes                           |

```tsx
// ✅
<p className="text-muted-foreground text-sm">
// ❌
<p className="text-[13px] text-gray-500">
```

Use `cn()` when classes are conditional.

## Checklist

- [ ] No raw colours
- [ ] Checked at 390px, 1440px and 1920px wide
- [ ] Text contrast is at least 4.5:1
