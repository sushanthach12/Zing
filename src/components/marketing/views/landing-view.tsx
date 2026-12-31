import Image from "next/image";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons";
import { SampleChatView } from "@/components/marketing/views/sample-chat-view";
import { Button } from "@/components/ui/button";

const DETAILS = [
  {
    title: "One person or the whole group",
    body: "Open a chat with anyone on Zing, or name a group and add the people who belong in it.",
  },
  {
    title: "Photos sit in the conversation",
    body: "Send one from your phone or computer. Everyone can open it full size, right where you were talking about it.",
  },
  {
    title: "You can tell who is around",
    body: "A green dot marks people who are online, and each chat shows who has seen your last message.",
  },
] as const;

/** Public home page. */
export const LandingView = () => (
  <div className="flex min-h-dvh flex-col">
    <div className="bg-primary text-primary-foreground">
      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <span className="flex items-center gap-2.5 text-xl font-semibold">
          <Image
            src="/images/logo.png"
            alt=""
            width={36}
            height={36}
            priority
          />
          Zing
        </span>
        <Button
          asChild
          variant="ghost"
          className="-mr-4 hover:bg-white/15 hover:text-white"
        >
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </header>

      <main className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-14 lg:pb-28">
        <div>
          <h1 className="text-[2.75rem] leading-[1.02] font-bold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Connect instantly, share everything.
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/90">
            Zing is a chat app for friends and family. Messages and photos
            arrive as they are sent, right in your browser.
          </p>
          <Button
            asChild
            size="lg"
            className="text-primary mt-8 h-12 bg-white px-6 text-base hover:bg-white/90"
          >
            <Link href="/sign-up">
              Create an account
              <ArrowRightIcon className="size-5" />
            </Link>
          </Button>
        </div>
        <div className="flex justify-center lg:justify-end">
          <SampleChatView />
        </div>
      </main>
    </div>

    <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="max-w-[18ch] text-3xl font-bold tracking-tight sm:text-4xl">
        Made for the people you already talk to
      </h2>
      <dl className="mt-10 divide-y border-y lg:mt-14">
        {DETAILS.map(({ title, body }) => (
          <div
            key={title}
            className="grid gap-2 py-7 lg:grid-cols-[1.1fr_1fr] lg:gap-16"
          >
            <dt className="text-xl font-semibold">{title}</dt>
            <dd className="text-muted-foreground max-w-[60ch] leading-relaxed">
              {body}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <footer className="bg-secondary mt-auto">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">
          Start with one message.
        </h2>
        <Button asChild size="lg" className="h-12 px-6 text-base">
          <Link href="/sign-up">Create an account</Link>
        </Button>
      </div>
    </footer>
  </div>
);
