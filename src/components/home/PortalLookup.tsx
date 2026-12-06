"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Certificate } from "@/components/diploma/Certificate";
import { Icon } from "@/components/ui/Icon";
import { useDiplomaLookup, type LookupStatus } from "@/hooks/useDiplomaLookup";
import { diplomaToCertificate, SAMPLE_CERTIFICATE } from "@/lib/diplomas/certificate";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/format";

const SAMPLE_IDS = [
  { id: "1200-142", label: "1200-142" },
  { id: "1200-087", label: "1200-087" },
  { id: "1200-999", label: "A wrong ID" },
];

const STATUS: Record<LookupStatus, { text: string; className: string }> = {
  idle: { text: "Waiting for a student ID", className: "bg-white text-ink" },
  loading: { text: "Checking records…", className: "bg-brand text-white" },
  found: { text: "Diploma found", className: "bg-leaf text-white" },
  missing: { text: "No record found", className: "bg-accent text-white" },
  error: { text: "Couldn't check right now", className: "bg-accent text-white" },
};

/** Hard-offset "sticker" shadow used across the portal. */
const BRUTAL = "border-2 border-ink shadow-[5px_5px_0_var(--color-ink)]";

/** Home-page diploma lookup with an animated certificate preview. */
export function PortalLookup() {
  const [value, setValue] = useState("");
  const { status, diploma, error, lookup } = useDiplomaLookup({ minDelayMs: 1200 });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    lookup(value);
  };
  const tryId = (id: string) => {
    setValue(id);
    lookup(id);
  };

  const cert = diploma ? diplomaToCertificate(diploma) : SAMPLE_CERTIFICATE;

  return (
    <>
      <div className="relative flex flex-[1_1_420px] flex-col gap-6">
        <span className={cn("self-start -rotate-3 rounded-full bg-white px-4 py-1.5 text-13 font-extrabold tracking-[0.08em] uppercase", BRUTAL)}>
          ✦ Diploma portal
        </span>
        <h2
          id="portal-h"
          className="m-0 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]"
        >
          Your diploma,{" "}
          <span className="relative inline-block whitespace-nowrap">
            <span aria-hidden="true" className="absolute inset-x-[-0.15em] inset-y-[0.08em] -z-0 -rotate-2 rounded-8 bg-brand" />
            <span className="relative text-white">one ID away.</span>
          </span>
        </h2>
        <p className="m-0 max-w-120 text-17 leading-[1.65] font-medium text-ink/80">
          Type a student ID and the diploma shows up instantly. Print it, download it, and let anyone check it&apos;s
          the real deal.
        </p>

        <form onSubmit={submit} className={cn("flex max-w-130 flex-col gap-3.5 rounded-20 bg-white p-5.5", BRUTAL, "shadow-[8px_8px_0_var(--color-ink)]")}>
          <label htmlFor="home-sid" className="text-base font-extrabold">
            Find a diploma
          </label>
          <div className="flex flex-wrap gap-2.5">
            <input
              id="home-sid"
              type="text"
              inputMode="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="1200-142"
              autoComplete="off"
              maxLength={40}
              className="h-13.5 min-w-0 flex-[1_1_200px] rounded-12 border-2 border-ink bg-canvas px-4 text-17 font-bold tracking-[0.02em] text-ink transition-shadow duration-200 placeholder:text-subtle focus:shadow-[0_0_0_4px_var(--color-sun)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex h-13.5 items-center justify-center gap-2 rounded-12 border-2 border-ink bg-brand px-5.5 text-base font-extrabold text-white shadow-[4px_4px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Icon name="search" strokeWidth={2.6} />
              Search
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-13 font-semibold text-muted">
            Try:
            {SAMPLE_IDS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => tryId(s.id)}
                className="min-h-8.5 rounded-full border-2 border-ink bg-white px-3 text-13 font-extrabold text-ink transition-[background-color,transform] duration-150 hover:-rotate-2 hover:bg-sun active:scale-95"
              >
                {s.label}
              </button>
            ))}
          </div>
        </form>
      </div>

      <div className="relative flex min-w-0 flex-[1_1_460px] flex-col items-center gap-6">
        <span
          role="status"
          className={cn(
            "inline-flex min-h-9 items-center gap-2 rounded-full px-4 text-13 font-extrabold transition-colors duration-300",
            BRUTAL,
            STATUS[status].className,
          )}
        >
          {status === "loading" && (
            <span
              aria-hidden="true"
              className="inline-block size-3.5 animate-spin rounded-full border-[2.5px] border-sun border-t-transparent"
            />
          )}
          {STATUS[status].text}
        </span>

        <div className="relative w-full max-w-115">
          <div
            className={cn(
              "relative overflow-hidden rounded-12 border-2 border-ink bg-white shadow-[10px_10px_0_var(--color-brand)] transition-[opacity,filter,transform] duration-500 ease-out-soft",
              status === "missing" || status === "error"
                ? "opacity-50 grayscale"
                : status === "found"
                  ? "scale-102 rotate-0"
                  : "-rotate-3",
            )}
          >
            <Certificate data={cert} idSuffix="home" />
            {status === "loading" && (
              <span
                aria-hidden="true"
                className="motion-scan absolute inset-x-0 top-0 h-11.5 border-b-[3px] border-brand bg-brand/20"
              />
            )}
            {status === "found" && (
              <span className="motion-seal absolute right-4.5 bottom-4.5 flex size-18 flex-col items-center justify-center gap-0.5 rounded-full border-2 border-ink bg-leaf text-white shadow-[3px_3px_0_var(--color-ink)] sm:size-26">
                <Icon name="check" size={30} strokeWidth={2.8} />
                <span className="text-11 font-extrabold tracking-[0.14em]">VERIFIED</span>
              </span>
            )}
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="absolute -top-10 -right-6 size-24 animate-[spin_16s_linear_infinite] sm:-right-10 sm:size-28"
          >
            <circle cx="60" cy="60" r="58" className="fill-white stroke-ink" strokeWidth="2.5" />
            <defs>
              <path id="portal-badge" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
            </defs>
            <text className="fill-ink text-[13px] font-extrabold tracking-[0.18em]">
              <textPath href="#portal-badge">GENUINE ✦ VERIFIED ✦ ONLINE ✦</textPath>
            </text>
            <circle cx="60" cy="60" r="18" className="fill-brand" />
            <path d="M52 60.5l5.5 5.5L69 54.5" fill="none" className="stroke-sun" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div aria-live="polite" className="w-full max-w-115">
          {status === "idle" && (
            <ol className="m-0 flex list-none flex-wrap justify-center gap-3 p-0">
              {["Enter ID", "We check records", "Print or download"].map((step, i) => (
                <li
                  key={step}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-13 font-extrabold",
                    BRUTAL,
                    "shadow-[3px_3px_0_var(--color-ink)]",
                    i === 1 ? "rotate-2" : "-rotate-1",
                  )}
                >
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-ink text-12 text-sun">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          )}
          {status === "found" && diploma && (
            <div className={cn("animate-pop-in flex flex-wrap items-center gap-3.5 rounded-18 bg-white px-4.5 py-4 text-ink", BRUTAL)}>
              <span className="flex size-11.5 flex-none items-center justify-center rounded-full border-2 border-ink bg-sun text-15 font-extrabold text-ink">
                {initials(diploma.studentName)}
              </span>
              <span className="flex min-w-0 flex-[1_1_160px] flex-col gap-0.5">
                <span className="text-base font-extrabold">{diploma.studentName}</span>
                <span className="text-13 text-muted">
                  {diploma.course} · Grade {diploma.grade || "—"}
                </span>
              </span>
              <Link
                href={`/diploma?id=${encodeURIComponent(diploma.regNo)}`}
                className="inline-flex h-11.5 items-center gap-2 rounded-12 border-2 border-ink bg-brand px-4.5 text-15 font-extrabold text-white no-underline shadow-[3px_3px_0_var(--color-ink)] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:text-white hover:shadow-[5px_5px_0_var(--color-ink)] active:translate-y-0.5 active:shadow-none"
              >
                <Icon name="eye" strokeWidth={2.2} />
                View diploma
              </Link>
            </div>
          )}
          {(status === "missing" || status === "error") && (
            <div className={cn("animate-pop-in flex items-start gap-3 rounded-18 bg-white px-4.5 py-4 text-ink", BRUTAL)}>
              <span className="flex size-10 flex-none items-center justify-center rounded-12 border-2 border-ink bg-accent text-white">
                <Icon name="alert" size={22} strokeWidth={2.2} />
              </span>
              <span className="flex flex-col gap-1 text-sm leading-normal text-body">
                <span className="text-15 font-extrabold text-ink">
                  {status === "missing" ? "No diploma found for this ID" : "Something went wrong"}
                </span>
                <span>
                  {status === "missing"
                    ? "Check the ID on your admission card, or contact the office if your course just finished."
                    : error}
                </span>
                {status === "error" && (
                  <button
                    type="button"
                    onClick={() => lookup(value)}
                    className="mt-1 self-start font-bold text-brand underline-offset-2 hover:underline"
                  >
                    Try again
                  </button>
                )}
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
