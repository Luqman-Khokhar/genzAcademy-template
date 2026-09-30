"use client";

import { useCallback, useRef, useState } from "react";
import { normaliseRegNo } from "@/lib/format";
import type { DiplomaDTO } from "@/types";

export type LookupStatus = "idle" | "loading" | "found" | "missing" | "error";

interface Options {
  /** Keeps the "checking records" state visible for at least this long, so the animation reads. */
  minDelayMs?: number;
}

export function useDiplomaLookup({ minDelayMs = 0 }: Options = {}) {
  const [status, setStatus] = useState<LookupStatus>("idle");
  const [diploma, setDiploma] = useState<DiplomaDTO | null>(null);
  const [error, setError] = useState("");
  const [lastId, setLastId] = useState("");
  const controller = useRef<AbortController | null>(null);

  const lookup = useCallback(
    async (raw: string) => {
      const id = normaliseRegNo(raw);
      controller.current?.abort();
      if (!id) {
        setStatus("idle");
        setDiploma(null);
        return;
      }
      const ac = new AbortController();
      controller.current = ac;
      setLastId(id);
      setStatus("loading");
      setError("");

      const started = Date.now();
      try {
        const res = await fetch(`/api/diplomas/${encodeURIComponent(id)}`, { signal: ac.signal });
        const body = await res.json().catch(() => ({}));
        const wait = minDelayMs - (Date.now() - started);
        if (wait > 0) await new Promise((r) => setTimeout(r, wait));
        if (ac.signal.aborted) return;

        if (res.ok && body.diploma) {
          setDiploma(body.diploma as DiplomaDTO);
          setStatus("found");
        } else if (res.status === 404) {
          setDiploma(null);
          setStatus("missing");
        } else {
          setDiploma(null);
          setError(body.error || "We couldn't check records right now.");
          setStatus("error");
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setDiploma(null);
        setError("We couldn't reach the server. Check your connection and try again.");
        setStatus("error");
      }
    },
    [minDelayMs],
  );

  return { status, diploma, error, lastId, lookup };
}
