> When to open this file: calling, changing or adding an endpoint or environment variable.

# API

Paths are written once, in `domain/api/endpoints.ts`.

| Method and path | Body | Success |
| --- | --- | --- |
| `POST /api/register` | `name`, `email`, `password` (72 bytes at most) | 201, user |
| `POST /api/settings` | `name`, `image` (https URL or null) | user |
| `POST /api/conversations` | `userId`, or `isGroup: true`, `name`, `memberIds` | conversation |
| `DELETE /api/conversations/:id` | none | 204 |
| `POST /api/conversations/:id/seen` | none | 204 |
| `POST /api/messages` | `conversationId`, `message` or `image` | message |
| `POST /api/pusher/auth` | form: `socket_id`, `channel_name` | Pusher signature |
| `/api/auth/*` | handled by NextAuth | |

All except `register` and `auth` need a session.

## Shape of a route

```ts
// ✅
export const POST = (request: Request) =>
  handleApi(async () => {
    const user = await requireUser();
    const input = await parseBody(request, bodySchema);
    return Response.json(unwrap(await container.someUseCase(user.id, input)));
  });
```

❌ `await request.json()` used without a schema, or a `try/catch` that repeats `handleApi`.

## Errors

A status and a short plain-text message: 400, 401, 404, 409. Not being a member is a 404, so the reply does not reveal that a chat exists. `requestJson` turns these back into a `DomainError`, and throws for them because `fetch` does not.

## Environment variables

Server (`lib/env/server.ts`): `NEXTAUTH_SECRET`, `CRYPTO_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `PUSHER_SECRET`, and optionally `GITHUB_ID`, `GITHUB_SECRET`. Prisma reads `DATABASE_URL` and NextAuth reads `NEXTAUTH_URL` themselves.

Browser (`lib/env/client.ts`): `NEXT_PUBLIC_APP_ID`, `NEXT_PUBLIC_APP_KEY`, and optionally `NEXT_PUBLIC_PUSHER_CLUSTER`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`. next-cloudinary reads `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` itself.

## Checklist

- [ ] Path added to `ENDPOINTS`
- [ ] Body parsed with zod, session checked
- [ ] New variable is in `lib/env/` and `.env.example`
