import Link from "next/link";
import { site } from "@/lib/site";

const YEAR = 2026;

/** Full footer used on the home page. */
export function SiteFooter() {
  const linkClass = "text-lilac no-underline hover:text-white";
  return (
    <footer className="mt-25 bg-brand text-lilac">
      <div className="mx-auto flex max-w-310 flex-col gap-12 px-6 pt-18 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-brand-500 pb-12">
          <h2 className="m-0 max-w-155 text-4xl leading-tight font-extrabold text-white">
            Your future in tech <span className="italic-accent ml-2 text-sun">starts in {site.city}.</span>
          </h2>
          <Link href="/#contact" className="btn-solid rounded-12 px-7 py-4 text-base">
            Enroll now
          </Link>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-lg font-extrabold text-white">{site.name}</span>
            <span className="text-sm leading-relaxed">{site.tagline}</span>
          </div>
          <nav aria-label="Explore" className="flex flex-col gap-2.5 text-15">
            <span className="font-bold text-white">Explore</span>
            <Link href="/courses" className={linkClass}>Courses</Link>
            <Link href="/#about" className={linkClass}>About</Link>
            <Link href="/#facilities" className={linkClass}>Facilities</Link>
          </nav>
          <nav aria-label="Students" className="flex flex-col gap-2.5 text-15">
            <span className="font-bold text-white">Students</span>
            <Link href="/diploma" className={linkClass}>Diploma portal</Link>
            <Link href="/#contact" className={linkClass}>Admissions</Link>
            <Link href="/admin/login" className={linkClass}>Staff login</Link>
          </nav>
          <div className="flex flex-col gap-2.5 text-15">
            <span className="font-bold text-white">Contact</span>
            <a href={`tel:${site.phone.tel}`} className={linkClass}>{site.phone.international}</a>
            <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
            <span>{site.address.short}</span>
          </div>
        </div>
        <span className="text-13 text-lilac-500">© {YEAR} {site.name}. All rights reserved.</span>
      </div>
    </footer>
  );
}

/** Slim footer for inner pages. */
export function CompactFooter() {
  return (
    <footer className="bg-brand text-lilac">
      <div className="mx-auto flex max-w-310 flex-wrap justify-between gap-3 px-6 py-7 text-sm">
        <span>© {YEAR} {site.name}</span>
        <span>
          {site.phone.international} · {site.address.short}
        </span>
      </div>
    </footer>
  );
}
