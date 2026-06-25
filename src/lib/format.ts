import type { CourseCategory, CourseKind } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

/** DD-MM-YYYY, the format printed on diplomas. */
export function formatDiplomaDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return "";
  return `${pad(d.getUTCDate())}-${pad(d.getUTCMonth() + 1)}-${d.getUTCFullYear()}`;
}

/** Parses DD-MM-YYYY, DD/MM/YYYY or YYYY-MM-DD into a UTC date. */
export function parseDiplomaDate(value: string): Date | null {
  const v = value.trim();
  let m = v.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
  if (m) return utcDate(+m[3], +m[2], +m[1]);
  m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return utcDate(+m[1], +m[2], +m[3]);
  return null;
}

function utcDate(y: number, mo: number, d: number): Date | null {
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d
    ? date
    : null;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const categoryOf = (kind: CourseKind): CourseCategory =>
  kind === "Diploma" || kind === "Certificate" ? "diploma" : kind === "Professional" ? "pro" : "short";

export const CATEGORY_FILTERS: { value: "all" | CourseCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "diploma", label: "Diplomas" },
  { value: "pro", label: "Professional" },
  { value: "short", label: "Short courses" },
];

export const kindLabel = (kind: CourseKind) =>
  kind === "Professional" ? "Professional course" : kind;

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Normalises a student registration number: trimmed, upper-case, single spaces removed. */
export const normaliseRegNo = (value: string) => value.trim().toUpperCase().replace(/\s+/g, "");

/** "PKR 25,000", or the raw value when it is still a [placeholder]. */
export const feeLabel = (fee: string) => (!fee ? "[Fee]" : fee.startsWith("[") ? fee : `PKR ${fee}`);
