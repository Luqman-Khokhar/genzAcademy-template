"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Brand } from "@/components/layout/Brand";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useHideOnScroll } from "@/hooks/useHideOnScroll";
import { cn } from "@/lib/cn";

/** `text` / `line` are the hover colours, taken from each target section's background. */
const NAV = [
  { href: "/courses", label: "Courses", key: "courses", icon: "book", text: "--color-accent", line: "--color-accent-300" },
  { href: "/#about", label: "About", key: "about", icon: "users", text: "--color-brand", line: "--color-brand-400" },
  { href: "/#facilities", label: "Facilities", key: "facilities", icon: "monitor", text: "--color-leaf", line: "--color-mint" },
  { href: "/#location", label: "Location", key: "location", icon: "pin", text: "--color-brand-450", line: "--color-lilac-500" },
] as const satisfies readonly { href: string; label: string; key: string; icon: IconName; text: string; line: string }[];

const TABS = [...NAV, { href: "/#portal", label: "Diploma", key: "diploma", icon: "medal" }] as const;

/** Small sticker pill: ink outline, hard shadow, lift on hover, press on click. */
const PILL =
  "inline-flex items-center gap-2 rounded-full border-2 border-ink text-sm font-extrabold text-ink no-underline shadow-[3px_3px_0_var(--color-ink)] transition-[translate,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:text-ink hover:shadow-[4px_4px_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none";

interface SiteHeaderProps {
  /** Highlights the matching nav item. */
  active?: (typeof NAV)[number]["key"];
  enrollHref?: string;
  /** Colour of the band the header sits over at the top of the page; `dark` lets the hero run underneath it. */
  tone?: "dark" | "light";
}

/** Home-page section id for each nav key, used to highlight the section currently on screen. */
const SECTION_IDS: Record<(typeof TABS)[number]["key"], string> = {
  courses: "courses",
  about: "about",
  facilities: "facilities",
  location: "location",
  diploma: "portal",
};

/** Key of the home-page section crossing the middle of the screen, or undefined on other pages. */
function useSectionSpy() {
  const [current, setCurrent] = useState<(typeof TABS)[number]["key"]>();
  useEffect(() => {
    const entries = Object.entries(SECTION_IDS)
      .map(([key, id]) => [key, document.getElementById(id)] as const)
      .filter((e): e is readonly [string, HTMLElement] => e[1] !== null);
    if (!entries.length) return;
    const io = new IntersectionObserver(
      (changes) => {
        for (const c of changes) {
          const key = entries.find(([, el]) => el === c.target)?.[0] as (typeof TABS)[number]["key"] | undefined;
          if (c.isIntersecting) setCurrent(key);
          else setCurrent((k) => (k === key ? undefined : k));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    entries.forEach(([, el]) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return current;
}

export function SiteHeader({ active, enrollHref = "/#contact", tone = "dark" }: SiteHeaderProps) {
  const { hidden, atTop } = useHideOnScroll();
  const spied = useSectionSpy();
  const current = active ?? spied;

  return (
    <>
      <header
        data-tone={tone}
        data-top={atTop || undefined}
        className={cn(
          "site-header sticky top-0 z-50 px-3 pt-3 transition-transform duration-400 ease-out-soft focus-within:translate-y-0 sm:px-4",
          tone === "dark" && "-mb-(--header-h)",
          hidden && "-translate-y-[calc(100%+0.5rem)]",
        )}
      >
        <div className="glass relative mx-auto max-w-310 overflow-hidden rounded-20">
          <span
            aria-hidden="true"
            className="scroll-progress absolute inset-x-0 bottom-0 h-0.75 origin-left scale-x-0 bg-accent"
          />
          <nav aria-label="Main" className="site-nav flex items-center justify-between gap-6 px-4 py-2.5 sm:px-5">
            <Brand className="site-brand" />
            <div className="hidden items-center gap-2 text-15 font-bold lg:flex">
              {NAV.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="navlink px-3.5 py-1.5"
                  style={{ "--nav-text": `var(${item.text})`, "--nav-line": `var(${item.line})` } as CSSProperties}
                  aria-current={current === item.key ? (active ? "page" : "location") : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <Link href="/#portal" className={cn(PILL, "bg-white px-4 py-2.5 max-lg:hidden")}>
                <Icon name="medal" />
                Get your diploma
              </Link>
              <Link href={enrollHref} className={cn(PILL, "bg-sun px-4.5 py-2.5 whitespace-nowrap")}>
                Enroll now
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <nav
        aria-label="Quick links"
        className="site-tabbar fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <ul className="glass mx-auto grid max-w-md grid-cols-5 rounded-20 p-1.5">
          {TABS.map((tab) => {
            const on = current === tab.key;
            return (
              <li key={tab.key}>
                <Link
                  href={tab.href}
                  aria-current={on ? (active ? "page" : "location") : undefined}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-14 px-1 py-2 text-11 font-bold no-underline transition-[background-color,color,transform] duration-200 active:scale-95",
                    on
                      ? "bg-ink text-sun hover:text-sun"
                      : "text-ink/70 hover:bg-sun/40 hover:text-ink",
                  )}
                >
                  <Icon name={tab.icon} size={20} />
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
