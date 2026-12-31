> When to open this file: touching sessions, passwords, user input, uploads or secrets.

# Security

## Sessions

- The session cookie is `zing.session-token` (`server/session-cookie.ts`), with a `__Secure-` prefix over HTTPS. NextAuth's default name clashes with other apps on `localhost`.
- Pages and layouts: `verifySession()`. API routes: `requireUser()`. Both look the user up, so a deleted account stops working at once.
- Being signed in is not enough: use-cases also check membership.

## Passwords

New passwords are hashed with bcrypt, cost 12. Accounts made before that hold AES-encrypted passwords, which can be reversed with `CRYPTO_SECRET`. They are switched to bcrypt the next time the person signs in.

- Do not remove `CRYPTO_SECRET` or the legacy check while any stored password does not start with `$2`.
- bcrypt ignores everything past 72 bytes, so longer passwords are refused.

```ts
// ✅ same reply for every failure
return err(unauthorizedError("Invalid credentials"));
// ❌ tells an attacker which emails exist
return err(notFoundError("No account with that email"));
```

## Known limits

- User and conversation channels are public Pusher channels, named after emails and ids. Anyone with the app key who knows a name could listen. Fixing it means `private-` channels and a membership check in `/api/pusher/auth`.
- The Cloudinary upload preset is unsigned, so anyone can upload with it.
- There is no rate limit on sign-in or registration.
- Registration says when an email is already used.
- There is no Content-Security-Policy header yet.
- Messages are not end-to-end encrypted.

## Logging

Use `logger` from `lib/logger.ts`. It removes passwords, tokens, cookies and emails by key name. Never log a request body.

## Secrets

`.env` is ignored by git and blocked for Claude in `.claude/settings.json`. Anything starting with `NEXT_PUBLIC_` is visible to everyone.

## Checklist

- [ ] Session and membership both checked
- [ ] Input parsed with zod; image URLs must be https
- [ ] No password field in any response or event
