"use client";

import { useEffect, useState } from "react";

interface Options {
  /** Always shown above this scroll offset (px). */
  offset?: number;
  /** Ignores scroll jitter smaller than this (px). */
  tolerance?: number;
}

/**
 * `hidden` is true while the user scrolls down past `offset` and flips back as soon as they scroll up.
 * `atTop` is true while the page sits at (or within a few px of) the very top.
 */
export function useHideOnScroll({ offset = 80, tolerance = 6 }: Options = {}) {
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const delta = y - lastY;
      setAtTop(y <= 8);
      if (y <= offset) setHidden(false);
      else if (Math.abs(delta) < tolerance) return;
      else setHidden(delta > 0);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [offset, tolerance]);

  return { hidden, atTop };
}
