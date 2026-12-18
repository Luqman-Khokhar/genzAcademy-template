"use client";

import { useEffect } from "react";

/**
 * Marks every `[data-pause-offscreen]` element with `data-offscreen` while it is out of view, so CSS can
 * pause its looping decorations (tickers, spinning badges, floating stickers). Renders nothing.
 */
export function PauseOffscreen() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    document.querySelectorAll("[data-pause-offscreen]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
