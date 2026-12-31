/**
 * TEMPORARY. Fills a local database with a demo account and starts the app on
 * port 4000 with it. Remove this file and the `demo` script in package.json
 * when the demo is no longer needed. `.env` is not changed.
 */
import { spawn } from "node:child_process";

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const DATABASE_URL =
  "mongodb://127.0.0.1:27099/zing_demo?replicaSet=rs0&directConnection=true&serverSelectionTimeoutMS=5000";
const PORT = "4000";
const PASSWORD = "demo1234";
const MINUTE = 60_000;

const prisma = new PrismaClient({ datasourceUrl: DATABASE_URL });

const addPeople = async () => {
  const hashedPassword = await bcrypt.hash(PASSWORD, 12);
  const names = [
    "Demo User",
    "Maya Costa",
    "Ben Okoro",
    "Priya Nair",
    "Tom Hughes",
    "Lena Fischer",
  ];
  const ids = {};
  for (const name of names) {
    const key = name.split(" ")[0].toLowerCase();
    const user = await prisma.user.create({
      data: { name, email: `${key}@zing.test`, hashedPassword },
    });
    ids[key] = user.id;
  }
  return ids;
};

/** Messages are one minute apart; the last one was sent `endedMinutesAgo`. */
const addChat = async (ids, { name, members, endedMinutesAgo, messages }) => {
  const connect = (keys) => ({
    connect: keys.map((key) => ({ id: ids[key] })),
  });
  const end = Date.now() - endedMinutesAgo * MINUTE;

  const { id } = await prisma.conversation.create({
    data: {
      ...(name && { name, isGroup: true }),
      users: connect(members),
      lastMessageAt: new Date(end),
    },
  });
  for (const [index, message] of messages.entries()) {
    await prisma.message.create({
      data: {
        body: message.body,
        image: message.image,
        createdAt: new Date(end - (messages.length - 1 - index) * MINUTE),
        conversation: { connect: { id } },
        sender: { connect: { id: ids[message.from] } },
        seen: connect(message.unread ? [message.from] : members),
      },
    });
  }
};

const seed = async () => {
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.user.deleteMany();

  const ids = await addPeople();
  await addChat(ids, {
    name: "Home for the weekend",
    members: ["demo", "maya", "ben", "priya"],
    endedMinutesAgo: 35,
    messages: [
      { from: "maya", body: "Train gets in at 6:40. Who's picking me up?" },
      { from: "ben", body: "Me. I'll be the one waving too much" },
      {
        from: "demo",
        body: "I'm bringing Biscuit, he's been at the door all day",
      },
      { from: "maya", body: "Tell him I have treats" },
      { from: "demo", body: "He heard you" },
      {
        from: "priya",
        body: "Dinner's at eight, so nobody fill up on the train.",
      },
    ],
  });
  await addChat(ids, {
    members: ["demo", "maya"],
    endedMinutesAgo: 20,
    messages: [
      { from: "maya", body: "Found this on my walk this morning" },
      {
        from: "maya",
        image: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
      },
      { from: "demo", body: "That's lovely, where is it?" },
    ],
  });
  await addChat(ids, {
    members: ["demo", "ben"],
    endedMinutesAgo: 4,
    messages: [
      { from: "demo", body: "Did you find the blue dish?" },
      {
        from: "ben",
        body: "Yes! It was in my car the whole time",
        unread: true,
      },
    ],
  });
  await addChat(ids, {
    members: ["demo", "tom"],
    endedMinutesAgo: 1600,
    messages: [
      { from: "tom", body: "Good game yesterday" },
      { from: "demo", body: "Rematch next week" },
    ],
  });
};

try {
  await seed();
} catch (error) {
  process.stderr.write(
    `The demo database on port 27099 is not available.\n${error.message}\n`,
  );
  process.exit(1);
} finally {
  await prisma.$disconnect();
}

process.stdout.write(
  `\nDemo: http://localhost:${PORT}/sign-in\n  demo@zing.test / ${PASSWORD}\n\n`,
);

const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "dev", "--port", PORT],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      DATABASE_URL,
      NEXTAUTH_URL: `http://localhost:${PORT}`,
    },
  },
);
server.on("exit", (code) => process.exit(code ?? 0));
