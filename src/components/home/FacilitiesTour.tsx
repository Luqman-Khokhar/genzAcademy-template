"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

interface Facility {
  title: string;
  sub: string;
  heading: string;
  text: string;
  points: string[];
  icon: IconName;
  /** Tailwind classes per facility theme. */
  theme: { panel: string; badge: string; dot1: string; dot2: string };
  link?: { href: string; label: string };
}

const FACILITIES: Facility[] = [
  {
    title: "Computer labs", sub: "Air-conditioned, one system each", heading: "Modern computer labs",
    text: "Air-conditioned labs where every student has their own system for the whole class.",
    points: ["One student, one system", "Course software pre-installed", `${site.stats[3].value} systems across [X] labs`],
    icon: "monitor",
    theme: { panel: "bg-brand-100", badge: "bg-brand text-white", dot1: "bg-sun", dot2: "bg-accent-300" },
  },
  {
    title: "High-speed internet", sub: "Fast Wi-Fi across campus", heading: "High-speed internet",
    text: "Fast, reliable Wi-Fi across the campus, so research, downloads and online tools never slow a class down.",
    points: ["Wi-Fi in every lab", "Online tools and platforms", "Practice freelancing platforms live"],
    icon: "wifi",
    theme: { panel: "bg-sky-100", badge: "bg-sky text-white", dot1: "bg-sun", dot2: "bg-accent-300" },
  },
  {
    title: "Backup power", sub: "UPS and generator", heading: "Backup power",
    text: "UPS and generator backup keep every system running, so load-shedding never cuts a lesson short.",
    points: ["UPS on every system", "Generator backup", "No unsaved work lost"],
    icon: "bolt",
    theme: { panel: "bg-sun-100", badge: "bg-sun text-sun-ink", dot1: "bg-brand", dot2: "bg-accent-300" },
  },
  {
    title: "Qualified teachers", sub: "Industry experienced", heading: "Qualified teachers",
    text: "Instructors with real industry and freelancing experience, teaching small batches so nobody gets left behind.",
    points: ["Industry experience", "Personal attention in small batches", "Help with projects after class"],
    icon: "users",
    theme: { panel: "bg-accent-100", badge: "bg-accent text-white", dot1: "bg-sun", dot2: "bg-brand" },
  },
  {
    title: "Comfortable campus", sub: "Clean and safe", heading: "Comfortable campus",
    text: "Clean, calm classrooms in a safe environment that parents can trust and students enjoy.",
    points: ["Clean, quiet classrooms", "Safe environment", "Easy to reach"],
    icon: "building",
    theme: { panel: "bg-leaf-100", badge: "bg-leaf text-white", dot1: "bg-sun", dot2: "bg-accent-300" },
  },
  {
    title: "Verifiable diplomas", sub: "QR-verified online", heading: "Verifiable diplomas",
    text: "Every diploma carries the student ID and a QR code, so anyone can confirm it is genuine in seconds.",
    points: ["Check online by student ID", "QR code on every diploma", "Print or download anytime"],
    icon: "medal",
    theme: { panel: "bg-plum-100", badge: "bg-plum text-white", dot1: "bg-sun", dot2: "bg-sky" },
    link: { href: "/diploma", label: "Open the diploma portal" },
  },
];

const INTERVAL_MS = 5000;

/** Auto-advancing tabbed tour of the campus. Runs while on screen; pauses while a keyboard user is on the tabs. */
export function FacilitiesTour() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [cycle, setCycle] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const paused = !inView || keyboardFocus;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % FACILITIES.length), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [active, paused, cycle]);

  const select = useCallback((i: number, focus = false) => {
    setActive(i);
    setCycle((c) => c + 1);
    if (focus) tabs.current[i]?.focus();
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    const n = FACILITIES.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") select((active + 1) % n, true);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") select((active - 1 + n) % n, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(n - 1, true);
    else return;
    e.preventDefault();
  };

  useEffect(() => {
    const list = listRef.current;
    const tab = tabs.current[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 6, behavior: "smooth" });
  }, [active]);

  const f = FACILITIES[active]!;

  return (
    <div
      ref={root}
      onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardFocus(false)}
      className="brutal flex flex-wrap gap-3.5 rounded-24 bg-white p-3.5 shadow-[8px_8px_0_var(--color-ink)]"
    >
      <div
        ref={listRef}
        role="tablist"
        aria-label="Facilities"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="no-scrollbar flex w-full snap-x gap-1.5 overflow-x-auto p-1.5 lg:w-auto lg:flex-[1_1_300px] lg:flex-col lg:overflow-visible"
      >
        {FACILITIES.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`fac-tab-${i}`}
              aria-selected={on}
              aria-controls="fac-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "relative flex shrink-0 snap-start items-center gap-3 rounded-16 border-2 px-3.5 pt-3 pb-4 text-left text-ink transition-[background-color,border-color,box-shadow,transform] duration-200 lg:w-full lg:gap-3.5 lg:px-4.5 lg:pt-4 lg:pb-5",
                on
                  ? cn("-rotate-1 border-ink shadow-[4px_4px_0_var(--color-ink)]", item.theme.panel)
                  : "border-transparent bg-transparent hover:border-ink hover:bg-canvas",
              )}
            >
              <span
                className={cn(
                  "flex size-9.5 flex-none items-center justify-center rounded-full border-2 border-ink text-13 font-extrabold transition-colors duration-300",
                  on ? "bg-ink text-sun" : "bg-white text-ink",
                )}
              >
                0{i + 1}
              </span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-15 font-extrabold whitespace-nowrap lg:text-base lg:whitespace-normal">{item.title}</span>
                <span className={cn("hidden text-13 font-medium lg:block", on ? "text-ink/75" : "text-muted")}>{item.sub}</span>
              </span>
              {on && (
                <span aria-hidden="true" className="absolute inset-x-4.5 bottom-2 h-1 overflow-hidden rounded-full bg-ink/15">
                  <span
                    key={`${active}-${cycle}`}
                    className="motion-tour-bar block h-full rounded-full bg-ink"
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="fac-panel"
        aria-labelledby={`fac-tab-${active}`}
        className="flex min-w-0 flex-[1.7_1_480px]"
      >
        <div
          key={active}
          className={cn("motion-tour-panel flex flex-1 flex-wrap items-center gap-8 rounded-20 border-2 border-ink p-6 sm:p-9", f.theme.panel)}
        >
          <div className="flex flex-[1_1_240px] flex-col gap-4">
            <h3 className="m-0 text-32 leading-tight font-extrabold tracking-[-0.02em] text-ink">{f.heading}</h3>
            <p className="m-0 text-base leading-[1.7] text-body">{f.text}</p>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-15 font-semibold text-ink">
              {f.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <span className="flex size-6 flex-none items-center justify-center rounded-full bg-ink text-white">
                    <Icon name="check" size={14} strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            {f.link && (
              <Link
                href={f.link.href}
                className="brutal brutal-press inline-flex items-center gap-1.5 self-start rounded-12 bg-white px-4 py-2.5 text-15 font-extrabold text-ink no-underline hover:text-ink"
              >
                {f.link.label}
                <Icon name="arrowRight" size={16} strokeWidth={2.2} />
              </Link>
            )}
          </div>
          <div aria-hidden="true" className="relative hidden h-70 flex-[1_1_220px] items-center justify-center sm:flex">
            <span className="absolute size-65 rounded-full border-2 border-dashed border-ink/25" />
            <span className="absolute size-47.5 rounded-full border-2 border-ink/20" />
            <span className={cn("motion-tour-icon flex size-30 items-center justify-center rounded-full border-2 border-ink shadow-[5px_5px_0_var(--color-ink)]", f.theme.badge)}>
              <Icon name={f.icon} size={56} strokeWidth={1.6} />
            </span>
            <span className={cn("motion-tour-dot absolute top-7.5 right-10 size-5 rounded-full border-2 border-ink", f.theme.dot1)} />
            <span className={cn("motion-tour-dot absolute bottom-11 left-9 size-4 rounded-full border-2 border-ink", f.theme.dot2)} />
          </div>
        </div>
      </div>
    </div>
  );
}
