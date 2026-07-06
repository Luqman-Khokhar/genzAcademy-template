"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-155 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="m-0 text-4xl font-extrabold text-brand">Something went wrong</h1>
      <p className="m-0 text-17 leading-relaxed text-muted">
        We couldn&apos;t load this page. Please try again — if it keeps happening, contact the office.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-solid rounded-12 px-6 py-4">
          Try again
        </button>
        <Link href="/" className="btn-outline rounded-12 px-6 py-4">
          Go to home
        </Link>
      </div>
    </main>
  );
}
