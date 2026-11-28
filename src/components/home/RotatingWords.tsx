"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

interface RotatingWordsProps {
  words: readonly string[];
  /** Time each word stays on screen (ms). */
  interval?: number;
  className?: string;
}

/** Cycles through `words` with a slide-up swap. Screen readers only get the first word. */
export function RotatingWords({ words, interval = 2600, className }: RotatingWordsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className={cn("word-mask", className)}>
      <span className="sr-only">{words[0]}</span>
      <span key={index} aria-hidden="true" className="word-in inline-block">
        {words[index]}
      </span>
    </span>
  );
}
