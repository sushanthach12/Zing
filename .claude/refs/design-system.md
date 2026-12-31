> When to open this file: building or changing something people see or click.

# Design system

## shadcn components

In `src/components/ui/`: alert-dialog, avatar, button, command, dialog, field, input, label, separator, sheet.

To add one: `pnpm dlx shadcn@latest add <name>`, then change its `lucide-react` import to `@/components/icons` and its `cn` import to `@/lib/utils`, and remove any package it added for those.

## Icons

Pikaicons free set (MIT), stroke style; solid marks the active navigation item. Each icon is an SVG component in `src/components/icons/`, exported from `index.ts`.

```tsx
// ✅
import { SendIcon } from "@/components/icons";
// ❌
import { Send } from "lucide-react";
```

`GoogleIcon` is the exception: it is Google's own four-colour logo.

To add one, copy the SVG from pikaicons.com into a new `<name>-icon.tsx` that matches its neighbours, and export it.

## Which overlay

| Need                        | Use                                           |
| --------------------------- | --------------------------------------------- |
| A form                      | `Dialog`                                      |
| Details of a chat           | Panel beside it from `xl`, `Sheet` below that |
| Confirm something permanent | `AlertDialog`                                 |

An open modal blocks clicks outside it, including Cloudinary's photo picker. `profile-template.tsx` hides its dialog while the picker is open. Do the same for any upload started from a dialog.

## States

Lists: `ListPanelSkeleton` while loading, one sentence with a next step when empty. Buttons: disabled with a `Spinner` while working.

## Accessibility

- Icon-only buttons have an `aria-label`.
- Things that navigate are links; things that act are buttons. Never a `div` with `onClick`.
- Errors sit under their field through `FieldError`.

## Checklist

- [ ] Works with the keyboard alone, with a visible focus ring
- [ ] Loading, empty, error and long-text states checked
