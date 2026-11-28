"use client";

import { BrokenFrame } from "@/components/illustrations";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container flex flex-col items-center py-16 text-center sm:py-24">
      <BrokenFrame className="w-64 text-fg sm:w-80" />
      <h1 className="mt-6 text-4xl sm:text-5xl">Something broke</h1>
      <p className="mb-8 mt-3 max-w-md text-muted">
        That wasn&apos;t supposed to happen. Try again, and if it keeps going,
        come back in a few minutes.
      </p>
      <Button size="lg" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
