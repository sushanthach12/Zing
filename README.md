# Zing

Connect instantly, share everything.

Zing is a real-time chat app for friends and family: direct and group chats, photos, online status and read receipts.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Prisma, MongoDB, NextAuth and Pusher.

## Set up

You need Node 22 or newer, pnpm, and accounts for MongoDB, Pusher and Cloudinary.

```bash
pnpm install
cp .env.example .env   # then fill in the values
pnpm prisma db push     # creates the database indexes
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Does |
| --- | --- |
| `pnpm dev` | Run locally |
| `pnpm build` and `pnpm start` | Run the production build |
| `pnpm test` | Unit tests |
| `pnpm verify` | Lint, type-check, test and build |

## Code layout

| Folder | Holds |
| --- | --- |
| `src/app` | Routes |
| `src/components/<feature>` | Screens, by feature |
| `src/domain` | Rules, with no framework code |
| `src/data` | Database, Pusher and HTTP |
| `src/di` | Connects the two |
| `src/server` | Sessions and API helpers |
| `test` | All tests |

`.claude/CLAUDE.md` has the full map and rules.

Icons are from [Pikaicons](https://pikaicons.com) (MIT).
