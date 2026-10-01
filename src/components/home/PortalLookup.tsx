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
  idle: { text: "Waiting for a student ID", className: "bg-sky-700 text-sky-50" },
  loading: { text: "Checking records…", className: "bg-brand text-white" },
  found: { text: "Diploma found", className: "bg-leaf-100 text-leaf-700" },
  missing: { text: "No record found", className: "bg-accent-100 text-accent-700" },
  error: { text: "Couldn't check right now", className: "bg-accent-100 text-accent-700" },
};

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
      <div className="relative flex flex-[1_1_420px] flex-col gap-5.5">
        <span className="eyebrow text-sun">
          <span aria-hidden="true" className="h-0.5 w-7 rounded-full bg-sun" />
          Diploma portal
        </span>
        <h2
          id="portal-h"
          className="m-0 text-[clamp(2rem,3.4vw,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.015em]"
        >
          Your diploma, <span className="italic-accent text-sun">one ID away</span>
        </h2>
        <p className="m-0 max-w-120 text-17 leading-[1.65] text-sky-50">
          Enter a student ID to see the diploma instantly. Students can print or download it, and anyone can confirm
          it is genuine.
        </p>

        <form onSubmit={submit} className="flex max-w-130 flex-col gap-3 rounded-20 bg-white p-5.5 text-ink">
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
              className="field-input h-13.5 flex-[1_1_200px] text-17 font-semibold tracking-[0.02em]"
            />
            <button type="submit" disabled={status === "loading"} className="btn-solid h-13.5 rounded-12 px-5.5 text-base">
              <Icon name="search" strokeWidth={2.4} />
              Search
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-13 text-muted">
            Try:
            {SAMPLE_IDS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => tryId(s.id)}
                className="min-h-8.5 rounded-full border border-field bg-canvas px-3 text-13 font-bold text-brand transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white active:scale-97"
              >
                {s.label}
              </button>
            ))}
          </div>
        </form>
      </div>

      <div className="relative flex min-w-0 flex-[1_1_460px] flex-col items-center gap-4.5">
        <span
          role="status"
          className={cn(
            "inline-flex min-h-8.5 items-center gap-2 rounded-full px-3.5 text-13 font-bold transition-colors duration-300",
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

        <div
          className={cn(
            "relative w-full max-w-115 overflow-hidden rounded-8 outline-8 outline-sky-500 transition-[opacity,filter,transform] duration-500 ease-out-soft",
            status === "missing" || status === "error"
              ? "opacity-45 grayscale"
              : status === "found"
                ? "scale-102 -rotate-[1.5deg]"
                : "-rotate-3",
          )}
        >
          <Certificate data={cert} idSuffix="home" />
          {status === "loading" && (
            <span
              aria-hidden="true"
              className="motion-scan absolute inset-x-0 top-0 h-11.5 border-b-[3px] border-sun bg-sun/30"
            />
          )}
          {status === "found" && (
            <span className="motion-seal absolute right-4.5 bottom-4.5 flex size-18 flex-col items-center justify-center gap-0.5 rounded-full border-4 border-white bg-leaf text-white outline-3 outline-leaf sm:size-26">
              <Icon name="check" size={30} strokeWidth={2.8} />
              <span className="text-11 font-extrabold tracking-[0.14em]">VERIFIED</span>
            </span>
          )}
        </div>

        <div aria-live="polite" className="w-full max-w-115">
          {status === "idle" && (
            <ol className="m-0 flex list-none flex-wrap justify-center gap-5.5 p-0 text-sm font-semibold text-sky-50">
              {["Enter ID", "We check records", "Print or download"].map((step, i) => (
                <li key={step} className="inline-flex items-center gap-2">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-sun text-12 font-extrabold text-sun-ink">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          )}
          {status === "found" && diploma && (
            <div className="animate-pop-in flex flex-wrap items-center gap-3.5 rounded-18 bg-white px-4.5 py-4 text-ink">
              <span className="flex size-11.5 flex-none items-center justify-center rounded-full bg-brand-100 text-15 font-extrabold text-brand">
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
                className="btn-solid h-11.5 rounded-12 px-4.5 text-15"
              >
                <Icon name="eye" strokeWidth={2.2} />
                View diploma
              </Link>
            </div>
          )}
          {(status === "missing" || status === "error") && (
            <div className="animate-pop-in flex items-start gap-3 rounded-18 bg-white px-4.5 py-4 text-ink">
              <span className="flex size-10 flex-none items-center justify-center rounded-12 bg-accent-100 text-accent">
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
                    className="mt-1 self-start font-bold text-sky underline-offset-2 hover:underline"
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
