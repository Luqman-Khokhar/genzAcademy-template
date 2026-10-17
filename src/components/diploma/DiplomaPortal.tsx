"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DiplomaResult } from "@/components/diploma/DiplomaResult";
import { Icon } from "@/components/ui/Icon";
import { useDiplomaLookup } from "@/hooks/useDiplomaLookup";

const STEPS = ["Enter student ID", "Preview diploma", "Print or download"];

/** Diploma portal: search by ID (kept in the URL), then preview, print or download. */
export function DiplomaPortal() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initial = params.get("id") ?? "";
  const [value, setValue] = useState(initial);
  const { status, diploma, error, lastId, lookup } = useDiplomaLookup();
  const searched = useRef(false);

  useEffect(() => {
    if (initial && !searched.current) {
      searched.current = true;
      lookup(initial);
    }
  }, [initial, lookup]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const id = value.trim().toUpperCase();
    setValue(id);
    router.replace(id ? `${pathname}?id=${encodeURIComponent(id)}` : pathname, { scroll: false });
    lookup(id);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-brand text-white">
        <div aria-hidden="true" className="ring-deco -top-65 -left-50 size-140 border-brand-600" />
        <div aria-hidden="true" className="ring-deco -right-30 -bottom-65 size-105 border-brand-600" />
        <div className="relative mx-auto flex max-w-310 flex-wrap items-center gap-10 px-6 pt-16 pb-18">
          <div className="flex flex-[1_1_460px] flex-col gap-4.5">
            <span className="eyebrow text-sun">Diploma portal</span>
            <h1 className="m-0 text-[clamp(2.25rem,4.4vw,3.375rem)] leading-[1.06] font-extrabold tracking-[-0.02em]">
              View, print and <span className="italic-accent text-sun">verify</span> your diploma
            </h1>
            <ol className="m-0 flex list-none flex-wrap gap-x-5.5 gap-y-2.5 p-0 text-15 text-lilac">
              {STEPS.map((s, i) => (
                <li key={s} className="inline-flex items-center gap-2">
                  <span className="inline-flex size-6.5 items-center justify-center rounded-full bg-sun text-13 font-extrabold text-sun-ink">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <form onSubmit={submit} className="flex flex-[1_1_420px] flex-col gap-3 rounded-20 bg-white p-7 text-ink">
            <label htmlFor="sid" className="text-15 font-bold">
              Student ID
            </label>
            <div className="flex flex-wrap gap-2.5">
              <input
                id="sid"
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="1200-142"
                autoComplete="off"
                maxLength={40}
                aria-describedby="sid-hint"
                className="field-input h-13.5 flex-[1_1_220px] text-17 font-semibold tracking-[0.02em]"
              />
              <button type="submit" disabled={status === "loading"} className="btn-solid h-13.5 rounded-12 px-6 text-base">
                {status === "loading" ? (
                  <span aria-hidden="true" className="size-4 animate-spin rounded-full border-[2.5px] border-white border-t-transparent" />
                ) : (
                  <Icon name="search" strokeWidth={2.4} />
                )}
                Search
              </button>
            </div>
            <span id="sid-hint" className="text-13 text-muted">
              Try 1200-142 or 1200-087. Your ID is on your admission card.
            </span>
          </form>
        </div>
      </section>

      <main className="mx-auto max-w-310 px-6 pt-12 pb-24" aria-live="polite">
        {status === "idle" && (
          <p className="mx-auto my-6 max-w-155 p-10 text-center text-base text-muted">
            Enter your student ID above to see your diploma.
          </p>
        )}
        {status === "loading" && (
          <div role="status" aria-label="Checking records" className="flex flex-col gap-6">
            <div className="skeleton h-23 rounded-20" />
            <div className="skeleton aspect-[780/540] w-full max-w-250 self-center rounded-24" />
          </div>
        )}
        {status === "found" && diploma && <DiplomaResult diploma={diploma} />}
        {(status === "missing" || status === "error") && (
          <div className="animate-rise card mx-auto my-6 flex max-w-155 flex-col items-center gap-3.5 rounded-24 p-10 text-center">
            <span className="flex size-16 items-center justify-center rounded-18 bg-accent-100 text-accent">
              <Icon name={status === "missing" ? "searchX" : "alert"} size={30} />
            </span>
            <h2 className="m-0 text-26 font-extrabold">
              {status === "missing" ? `No diploma found for ${lastId}` : "We couldn't check records"}
            </h2>
            <p className="m-0 text-base leading-relaxed text-muted">
              {status === "missing"
                ? "Check the ID on your admission card and try again. If your course has just finished, your diploma may not be uploaded yet."
                : error}
            </p>
            {status === "missing" ? (
              <Link href="/#contact" className="btn mt-1.5 rounded-12 bg-leaf px-5.5 py-3.5 text-white hover:bg-leaf-700 hover:text-white">
                Contact the office
              </Link>
            ) : (
              <button type="button" onClick={() => lookup(lastId)} className="btn-outline mt-1.5 rounded-12 px-5.5 py-3.5">
                <Icon name="refresh" />
                Try again
              </button>
            )}
          </div>
        )}
      </main>
    </>
  );
}
