"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const SLIDES = [
  { src: "/hero/lab-wide.webp", position: "object-[60%_center]" },
  { src: "/hero/lab-detail.webp", position: "object-[70%_center]" },
  { src: "/hero/lab-portrait.webp", position: "object-[center_40%]" },
] as const;

/** Time each photo stays up before the next fades in (ms). */
const INTERVAL = 7000;

/**
 * Lab photos cross-fading behind the hero. The incoming photo fades in on top while the
 * outgoing one stays fully opaque underneath, so the purple never flashes through mid-swap.
 * The purple duotone is baked into the image files (no live blend mode), and the timer only
 * runs while the hero is on screen and the tab is visible.
 */
export function HeroBackdrop() {
  const [{ active, prev }, setSlides] = useState<{ active: number; prev: number | null }>({ active: 0, prev: null });

  const root = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!inView || !tabVisible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setSlides(({ active: i }) => ({ active: (i + 1) % SLIDES.length, prev: i }));
    }, INTERVAL);
    return () => clearInterval(t);
  }, [inView, tabVisible]);

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-55">
        {SLIDES.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt=""
            fill
            sizes="100vw"
            quality={70}
            priority={i === 0}
            loading={i === 0 ? undefined : "eager"}
            className={cn(
              "object-cover",
              slide.position,
              i === active && "z-20 scale-100 opacity-100 [transition:opacity_2.4s_ease-in-out,transform_10s_linear]",
              i === prev && "z-10 scale-100 opacity-100 [transition:transform_10s_linear]",
              i !== active && i !== prev && "z-0 scale-110 opacity-0 transition-none",
            )}
          />
        ))}
      </div>
      <div className="hero-scrim absolute inset-0" />
    </div>
  );
}
