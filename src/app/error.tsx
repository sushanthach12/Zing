"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-xl font-semibold">This page could not load</h1>
      <p className="text-muted-foreground text-sm">
        Try again. If it keeps happening, reload the app.
      </p>
      <Button onClick={reset}>Try again</Button>
      {error.digest && (
        <p className="text-muted-foreground text-xs">Ref: {error.digest}</p>
      )}
    </main>
  );
}
