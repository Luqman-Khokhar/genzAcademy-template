import Link from "next/link";
import { Brand } from "@/components/layout/Brand";
import { Icon } from "@/components/ui/Icon";

const NAV = [
  { href: "/courses", label: "Courses", key: "courses" },
  { href: "/#about", label: "About", key: "about" },
  { href: "/#facilities", label: "Facilities", key: "facilities" },
  { href: "/#location", label: "Location", key: "location" },
] as const;

interface SiteHeaderProps {
  /** Highlights the matching nav item. */
  active?: (typeof NAV)[number]["key"];
  enrollHref?: string;
}

export function SiteHeader({ active, enrollHref = "/#contact" }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <span
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 -bottom-px h-0.75 origin-left scale-x-0 bg-accent"
      />
      <nav
        aria-label="Main"
        className="site-nav mx-auto flex max-w-310 flex-wrap items-center gap-x-8 gap-y-4 px-6 py-3.5"
      >
        <Brand />
        <div className="flex flex-[1_1_360px] flex-wrap justify-center gap-x-7 gap-y-1 text-15 font-semibold">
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
        <div className="flex flex-wrap gap-2.5">
          <Link href="/diploma" className="btn-outline rounded-10 px-4.5 py-3 text-sm">
            <Icon name="medal" />
            Get your diploma
          </Link>
          <Link href={enrollHref} className="btn-solid rounded-10 px-5 py-3 text-sm">
            Enroll now
          </Link>
        </div>
      </nav>
    </header>
  );
}
