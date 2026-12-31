import Image from "next/image";

interface NoChatSelectedProps {
  readonly title: string;
  readonly hint: string;
  readonly action?: React.ReactNode;
}

/** Fills the chat area on wide screens until a conversation is opened. */
export const NoChatSelected = ({
  title,
  hint,
  action,
}: NoChatSelectedProps) => (
  <main className="bg-surface hidden flex-1 flex-col items-center justify-center px-6 text-center lg:flex">
    <Image src="/images/logo.png" alt="" width={72} height={72} />
    <h2 className="mt-5 text-lg font-semibold">{title}</h2>
    <p className="text-muted-foreground mt-1 max-w-[40ch] text-sm text-balance">
      {hint}
    </p>
    {action && <div className="mt-5">{action}</div>}
  </main>
);
