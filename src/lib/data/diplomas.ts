import "server-only";
import { connectDB } from "@/lib/db";
import { Diploma } from "@/lib/models/Diploma";
import { toDiplomaDTO } from "@/lib/data/mappers";
import { normaliseRegNo } from "@/lib/format";
import type { DiplomaDTO } from "@/types";

const notDeleted = { deletedAt: null };

export async function findDiplomaByRegNo(regNo: string): Promise<DiplomaDTO | null> {
  const key = normaliseRegNo(regNo);
  if (!key || key.length > 40) return null;
  await connectDB();
  const doc = await Diploma.findOne({ ...notDeleted, regNo: key }).lean();
  return doc ? toDiplomaDTO(doc) : null;
}

/** Internal lookup that also exposes the stored PDF path. */
export async function findDiplomaRecord(regNo: string) {
  const key = normaliseRegNo(regNo);
  if (!key || key.length > 40) return null;
  await connectDB();
  return Diploma.findOne({ ...notDeleted, regNo: key }).lean();
}

export async function getRecentPdfDiplomas(limit = 6): Promise<DiplomaDTO[]> {
  await connectDB();
  const docs = await Diploma.find({ ...notDeleted, source: "pdf" })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return docs.map(toDiplomaDTO);
}

export async function getDiplomaStats() {
  await connectDB();
  const [total, pdf] = await Promise.all([
    Diploma.countDocuments(notDeleted),
    Diploma.countDocuments({ ...notDeleted, source: "pdf" }),
  ]);
  return { total, pdf, excel: total - pdf };
}

/** Which of these registration numbers already exist. */
export async function existingRegNos(regNos: string[]): Promise<Set<string>> {
  if (regNos.length === 0) return new Set();
  await connectDB();
  const docs = await Diploma.find({ ...notDeleted, regNo: { $in: regNos } }, { regNo: 1 }).lean();
  return new Set(docs.map((d) => d.regNo));
}
