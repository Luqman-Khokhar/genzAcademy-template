import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Uploads live in ./storage (git-ignored), outside the public folder.
const ROOT = path.join(process.cwd(), "storage");

/** Resolves a stored relative path, refusing anything outside the upload root. */
function resolveInside(relative: string): string {
  const full = path.join(ROOT, path.normalize(relative));
  if (!full.startsWith(ROOT + path.sep)) throw new Error("Invalid file path.");
  return full;
}

export const isPdf = (bytes: Uint8Array) =>
  bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46; // %PDF

export async function saveDiplomaPdf(regNo: string, bytes: Uint8Array): Promise<string> {
  const safe = regNo.replace(/[^A-Z0-9-]/gi, "_");
  const relative = path.posix.join("diplomas", `${safe}-${Date.now()}.pdf`);
  const full = resolveInside(relative);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, bytes);
  return relative;
}

export async function readStoredFile(relative: string): Promise<Buffer> {
  return readFile(resolveInside(relative));
}
