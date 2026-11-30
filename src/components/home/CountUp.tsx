"use client";

import { useEffect, useRef, useState } from "react";

const fmt = new Intl.NumberFormat("en-US");

interface CountUpProps {
  value: number;
  suffix?: string;
  /** Animation length (ms). */
  duration?: number;
}

/** Counts from 0 to `value` the first time it scrolls into view. Screen readers get the final value only. */
export function CountUp({ value, suffix = "", duration = 1600 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        // easeOutExpo: fast start, gentle landing.
        setCurrent(Math.round(value * (t === 1 ? 1 : 1 - 2 ** (-10 * t))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    frame = requestAnimationFrame(() => {
      setCurrent(0);
      io.observe(el);
    });

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      <span className="sr-only">
        {fmt.format(value)}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        {fmt.format(current)}
        {suffix && <span className="text-accent">{suffix}</span>}
      </span>
    </span>
  );
}
