"use client";

import Link from "next/link";
import { Brand } from "@/components/layout/Brand";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useHideOnScroll } from "@/hooks/useHideOnScroll";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/courses", label: "Courses", key: "courses", icon: "book" },
  { href: "/#about", label: "About", key: "about", icon: "users" },
  { href: "/#facilities", label: "Facilities", key: "facilities", icon: "monitor" },
  { href: "/#location", label: "Location", key: "location", icon: "pin" },
] as const satisfies readonly { href: string; label: string; key: string; icon: IconName }[];

const TABS = [...NAV, { href: "/#portal", label: "Diploma", key: "diploma", icon: "medal" }] as const;

interface SiteHeaderProps {
  /** Highlights the matching nav item. */
  active?: (typeof NAV)[number]["key"];
  enrollHref?: string;
  /** Colour of the band the header sits over at the top of the page; `dark` lets the hero run underneath it. */
  tone?: "dark" | "light";
}

export function SiteHeader({ active, enrollHref = "/#contact", tone = "dark" }: SiteHeaderProps) {
  const { hidden, atTop } = useHideOnScroll();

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
            <div className="hidden items-center gap-7 text-15 font-semibold lg:flex">
              {NAV.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="navlink"
                  aria-current={active === item.key ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <Link href="/#portal" className="btn-outline hidden rounded-10 px-4.5 py-3 text-sm lg:inline-flex">
                <Icon name="medal" />
                Get your diploma
              </Link>
              <Link href={enrollHref} className="btn-solid rounded-10 px-4 py-2.5 text-sm lg:px-5 lg:py-3">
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
            const current = active === tab.key;
            return (
              <li key={tab.key}>
                <Link
                  href={tab.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-14 px-1 py-2 text-11 font-bold no-underline transition-[background-color,color,transform] duration-200 active:scale-95",
                    current
                      ? "bg-brand text-white hover:text-white"
                      : "text-muted hover:bg-brand-100/70 hover:text-brand",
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
