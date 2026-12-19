import Link from "next/link";
import { site } from "@/lib/site";

const YEAR = 2026;

/** Full footer used on the home page, in the sticker style of the home sections. */
export function SiteFooter() {
  const linkClass =
    "inline-flex min-h-11 items-center self-start text-lilac no-underline decoration-sun decoration-wavy decoration-2 underline-offset-4 transition-colors duration-200 hover:text-white hover:underline";
  const headingClass = "mb-1 text-12 font-extrabold tracking-[0.1em] text-sun uppercase";
  return (
    <footer className="overflow-hidden bg-ink text-lilac">
      <div className="mx-auto flex max-w-310 flex-col gap-14 px-6 pt-20 pb-8">
        <div className="brutal relative flex flex-wrap items-center justify-between gap-6 rounded-24 bg-sun p-7 text-ink shadow-[8px_8px_0_var(--color-brand-400)] sm:p-10">
          <span className="brutal absolute -top-4 left-6 -rotate-3 rounded-full bg-white px-3.5 py-1 text-12 font-extrabold tracking-[0.08em] uppercase shadow-[3px_3px_0_var(--color-ink)]">
            ✦ Admissions open
          </span>
          <h2 className="m-0 max-w-155 text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
            Your future in tech starts in {site.city}.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="brutal brutal-press inline-flex items-center rounded-12 bg-brand px-6 py-3.5 text-base font-extrabold text-white no-underline hover:text-white"
            >
              Enroll now
            </Link>
            <a
              href={site.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal brutal-press inline-flex items-center rounded-12 bg-white px-6 py-3.5 text-base font-extrabold text-ink no-underline hover:text-ink"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 flex flex-col gap-3 lg:col-span-1">
            <span className="text-lg font-extrabold text-white">{site.name}</span>
            <span className="max-w-75 text-sm leading-relaxed">{site.tagline}</span>
          </div>
          <nav aria-label="Explore" className="flex flex-col text-15">
            <span className={headingClass}>Explore</span>
            <Link href="/courses" className={linkClass}>Courses</Link>
            <Link href="/#about" className={linkClass}>About</Link>
            <Link href="/#facilities" className={linkClass}>Facilities</Link>
          </nav>
          <nav aria-label="Students" className="flex flex-col text-15">
            <span className={headingClass}>Students</span>
            <Link href="/diploma" className={linkClass}>Diploma portal</Link>
            <Link href="/#contact" className={linkClass}>Admissions</Link>
            <Link href="/admin/login" className={linkClass}>Staff login</Link>
          </nav>
          <div className="col-span-2 flex flex-col text-15 lg:col-span-1">
            <span className={headingClass}>Say hi</span>
            <a href={`tel:${site.phone.tel}`} className={linkClass}>{site.phone.international}</a>
            <a href={`mailto:${site.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>{site.email}</a>
            <span>{site.address.short}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-13 text-lilac-500">
          <span>© {YEAR} {site.name}. All rights reserved.</span>
          <span>
            Made with <span className="text-accent-300">♥</span> in {site.city}
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none -mt-4 flex justify-center select-none">
        <span className="translate-y-[22%] text-[clamp(5rem,21vw,19rem)] leading-[0.8] font-extrabold tracking-[-0.05em] whitespace-nowrap text-brand">
          GENZ
        </span>
      </div>
    </footer>
  );
}

/** Slim footer for inner pages. */
export function CompactFooter() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-lilac">
      <div className="mx-auto flex max-w-310 flex-wrap justify-between gap-3 px-6 py-7 text-sm">
        <span>© {YEAR} {site.name}</span>
        <span>
          {site.phone.international} · {site.address.short}
        </span>
      </div>
    </footer>
  );
}
