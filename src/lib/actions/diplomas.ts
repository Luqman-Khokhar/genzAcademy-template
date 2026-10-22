"use server";

import { randomUUID } from "node:crypto";
import { connectDB } from "@/lib/db";
import { Diploma } from "@/lib/models/Diploma";
import { requireAdmin } from "@/lib/auth/session";
import { existingRegNos, findDiplomaByRegNo, getRecentPdfDiplomas } from "@/lib/data/diplomas";
import { parseDiplomaSheet, validateRows } from "@/lib/diplomas/excel";
import { isPdf, saveDiplomaPdf } from "@/lib/diplomas/storage";
import { DIPLOMA_PDF_MAX_BYTES } from "@/lib/constants";
import { parseDiplomaDate } from "@/lib/format";
import { fieldErrors, pdfDiplomaSchema } from "@/lib/validation/schemas";
import type { ActionResult, DiplomaDTO, ImportPreview, ImportRow } from "@/types";

const EXCEL_MAX_BYTES = 5 * 1024 * 1024;

export async function previewImportAction(formData: FormData): Promise<ActionResult<ImportPreview>> {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Choose an Excel file to upload." };
  if (!/\.xlsx$/i.test(file.name)) return { ok: false, error: "Upload an .xlsx file. Older .xls files aren't supported." };
  if (file.size > EXCEL_MAX_BYTES) return { ok: false, error: "The file is larger than 5 MB." };

  try {
    const sheet = await parseDiplomaSheet(await file.arrayBuffer());
    if (sheet.rows.length === 0) return { ok: false, error: "The sheet has a header but no student rows." };
    const existing = await existingRegNos(sheet.rows.map((r) => r.regNo).filter(Boolean));
    return {
      ok: true,
      data: {
        fileName: file.name.slice(0, 120),
        rows: validateRows(sheet.rows, existing),
        matchedColumns: sheet.matchedColumns,
        totalColumns: sheet.totalColumns,
      },
    };
  } catch (err) {
    const message = err instanceof Error && err.message.length < 160 ? err.message : "Couldn't read that file.";
    console.error("[diplomas] preview failed", err);
    return { ok: false, error: message };
  }
}

/**
 * Publishes the rows that pass validation. Rows are re-validated here,
 * so anything edited in the browser can't bypass the checks.
 */
export async function publishImportAction(
  rows: ImportRow[],
): Promise<ActionResult<{ published: number; skipped: number }>> {
  await requireAdmin();
  if (!Array.isArray(rows) || rows.length === 0) return { ok: false, error: "Nothing to publish." };
  if (rows.length > 2000) return { ok: false, error: "Import up to 2,000 rows at a time." };

  try {
    const clean: ImportRow[] = rows.map((r) => ({
      rowNumber: Number(r.rowNumber) || 0,
      regNo: String(r.regNo ?? "").trim().toUpperCase().replace(/\s+/g, ""),
      studentName: String(r.studentName ?? "").trim(),
      fatherName: String(r.fatherName ?? "").trim(),
      course: String(r.course ?? "").trim(),
      duration: String(r.duration ?? "").trim(),
      grade: String(r.grade ?? "").trim().toUpperCase(),
      obtainedMarks: typeof r.obtainedMarks === "number" ? r.obtainedMarks : null,
      totalMarks: typeof r.totalMarks === "number" ? r.totalMarks : null,
      issued: String(r.issued ?? "").trim(),
      errors: [],
    }));
    const existing = await existingRegNos(clean.map((r) => r.regNo).filter(Boolean));
    const validated = validateRows(clean, existing);
    const ready = validated.filter((r) => r.errors.length === 0);
    if (ready.length === 0) return { ok: false, error: "No rows are ready to publish. Fix the errors and upload again." };

    const batch = randomUUID();
    await connectDB();
    await Diploma.insertMany(
      ready.map((r) => ({
        regNo: r.regNo,
        studentName: r.studentName,
        fatherName: r.fatherName,
        course: r.course,
        duration: r.duration,
        award: "Diploma",
        grade: r.grade,
        obtainedMarks: r.obtainedMarks,
        totalMarks: r.totalMarks,
        issuedAt: parseDiplomaDate(r.issued),
        source: "excel",
        importBatch: batch,
      })),
      { ordered: false },
    );
    const skipped = validated.length - ready.length;
    return {
      ok: true,
      message: `${ready.length} diploma${ready.length === 1 ? "" : "s"} published`,
      data: { published: ready.length, skipped },
    };
  } catch (err) {
    console.error("[diplomas] publish failed", err);
    return { ok: false, error: "Couldn't publish the diplomas. Please try again." };
  }
}

export async function uploadPdfDiplomaAction(formData: FormData): Promise<ActionResult<DiplomaDTO>> {
  await requireAdmin();
  const parsed = pdfDiplomaSchema.safeParse({
    regNo: String(formData.get("regNo") ?? ""),
    studentName: String(formData.get("studentName") ?? ""),
    fatherName: String(formData.get("fatherName") ?? ""),
    course: String(formData.get("course") ?? ""),
    issueDate: String(formData.get("issueDate") ?? ""),
  });
  if (!parsed.success) {
    return { ok: false, error: "Check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: "Attach the diploma PDF.", fieldErrors: { file: "Attach the diploma PDF." } };
  }
  if (file.size > DIPLOMA_PDF_MAX_BYTES) {
    return { ok: false, error: "The PDF is larger than 10 MB.", fieldErrors: { file: "The PDF is larger than 10 MB." } };
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!isPdf(bytes)) {
    return { ok: false, error: "That file isn't a PDF.", fieldErrors: { file: "That file isn't a PDF." } };
  }

  const issuedAt = parseDiplomaDate(parsed.data.issueDate);
  if (!issuedAt) return { ok: false, error: "Choose an issue date.", fieldErrors: { issueDate: "Choose an issue date." } };

  try {
    if ((await existingRegNos([parsed.data.regNo])).size > 0) {
      const msg = "A diploma with this Reg. No. already exists.";
      return { ok: false, error: msg, fieldErrors: { regNo: msg } };
    }
    const pdfFile = await saveDiplomaPdf(parsed.data.regNo, bytes);
    await connectDB();
    await Diploma.create({
      regNo: parsed.data.regNo,
      studentName: parsed.data.studentName,
      fatherName: parsed.data.fatherName,
      course: parsed.data.course,
      issuedAt,
      source: "pdf",
      pdfFile,
    });
    const saved = await findDiplomaByRegNo(parsed.data.regNo);
    return { ok: true, message: `Diploma saved for ${parsed.data.studentName}`, data: saved! };
  } catch (err) {
    console.error("[diplomas] pdf upload failed", err);
    return { ok: false, error: "Couldn't save the diploma. Please try again." };
  }
}

export async function recentPdfUploadsAction(): Promise<DiplomaDTO[]> {
  await requireAdmin();
  return getRecentPdfDiplomas();
}
