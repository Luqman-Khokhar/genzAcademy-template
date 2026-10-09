import "server-only";
import ExcelJS from "exceljs";
import { diplomaRowSchema } from "@/lib/validation/schemas";
import { formatDiplomaDate, parseDiplomaDate } from "@/lib/format";
import type { ImportRow } from "@/types";

type Field = keyof Omit<ImportRow, "rowNumber" | "errors">;

export const TEMPLATE_COLUMNS: { field: Field; header: string; width: number; example: string | number }[] = [
  { field: "regNo", header: "Reg. No.", width: 14, example: "1200-142" },
  { field: "studentName", header: "Student Name", width: 24, example: "Ayesha Siddiqui" },
  { field: "fatherName", header: "Father's Name", width: 24, example: "Muhammad Siddiqui" },
  { field: "course", header: "Course", width: 28, example: "Information Technology" },
  { field: "duration", header: "Duration", width: 12, example: "1 Year" },
  { field: "grade", header: "Grade", width: 8, example: "A+" },
  { field: "obtainedMarks", header: "Obtained Marks", width: 15, example: 455 },
  { field: "totalMarks", header: "Total Marks", width: 12, example: 500 },
  { field: "issued", header: "Issue Date (DD-MM-YYYY)", width: 24, example: "15-10-2026" },
];

const ALIASES: Record<Field, string[]> = {
  regNo: ["reg no", "regno", "registration no", "registration number", "reg number", "student id", "id"],
  studentName: ["student name", "name", "student"],
  fatherName: ["father's name", "fathers name", "father name", "father", "s/o"],
  course: ["course", "course name", "program"],
  duration: ["duration", "course duration"],
  grade: ["grade"],
  obtainedMarks: ["obtained marks", "obtain marks", "marks obtained", "obtained", "marks"],
  totalMarks: ["total marks", "total"],
  issued: ["issue date", "issued", "issued on", "date of issue", "date"],
};

const normaliseHeader = (h: string) =>
  h.toLowerCase().replace(/\(.*?\)/g, "").replace(/[._]/g, " ").replace(/\s+/g, " ").trim();

function cellText(value: ExcelJS.CellValue): string {
  if (value == null) return "";
  if (value instanceof Date) return formatDiplomaDate(value);
  if (typeof value === "object") {
    if ("richText" in value) return value.richText.map((r) => r.text).join("");
    if ("result" in value) return cellText(value.result as ExcelJS.CellValue);
    if ("text" in value) return String(value.text);
    return "";
  }
  return String(value).trim();
}

function toNumber(raw: string): number | null {
  const n = Number(raw.replace(/,/g, ""));
  return raw === "" || Number.isNaN(n) ? null : n;
}

export interface ParsedSheet {
  rows: ImportRow[];
  matchedColumns: number;
  totalColumns: number;
}

/** Reads the first worksheet; the first non-empty row is the header. */
export async function parseDiplomaSheet(buffer: ArrayBuffer): Promise<ParsedSheet> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer);
  const sheet = workbook.worksheets[0];
  if (!sheet) throw new Error("The file has no worksheets.");

  let headerRowNumber = 0;
  const columnMap = new Map<number, Field>();
  let totalColumns = 0;

  sheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (headerRowNumber) return;
    headerRowNumber = rowNumber;
    row.eachCell((cell, col) => {
      totalColumns++;
      const header = normaliseHeader(cellText(cell.value));
      const field = (Object.keys(ALIASES) as Field[]).find(
        (f) => !Array.from(columnMap.values()).includes(f) && ALIASES[f].includes(header),
      );
      if (field) columnMap.set(col, field);
    });
  });

  const missing = (["regNo", "studentName", "course"] as Field[]).filter(
    (f) => !Array.from(columnMap.values()).includes(f),
  );
  if (!headerRowNumber || missing.length) {
    throw new Error("Couldn't find the Reg. No., Student Name and Course columns. Use the Excel template.");
  }

  const rows: ImportRow[] = [];
  sheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (rowNumber <= headerRowNumber) return;
    const raw: Record<Field, string> = {
      regNo: "", studentName: "", fatherName: "", course: "", duration: "",
      grade: "", obtainedMarks: "", totalMarks: "", issued: "",
    } as Record<Field, string>;
    columnMap.forEach((field, col) => {
      raw[field] = cellText(row.getCell(col).value);
    });
    if (Object.values(raw).every((v) => !v)) return;
    rows.push({
      rowNumber,
      regNo: raw.regNo.toUpperCase().replace(/\s+/g, ""),
      studentName: raw.studentName,
      fatherName: raw.fatherName,
      course: raw.course,
      duration: raw.duration,
      grade: raw.grade.toUpperCase(),
      obtainedMarks: toNumber(raw.obtainedMarks),
      totalMarks: toNumber(raw.totalMarks),
      issued: raw.issued,
      errors: [],
    });
  });

  if (rows.length > 2000) throw new Error("Import up to 2,000 rows at a time.");
  return { rows, matchedColumns: columnMap.size, totalColumns };
}

/** Adds row-level errors: schema, dates, marks, duplicates in sheet and in the database. */
export function validateRows(rows: ImportRow[], existing: Set<string>): ImportRow[] {
  const seen = new Map<string, number>();
  for (const r of rows) if (r.regNo) seen.set(r.regNo, (seen.get(r.regNo) ?? 0) + 1);

  return rows.map((r) => {
    const errors: string[] = [];
    const parsed = diplomaRowSchema.safeParse(r);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) if (!errors.includes(issue.message)) errors.push(issue.message);
    }
    if (r.issued && !parseDiplomaDate(r.issued)) errors.push("Issue date should be DD-MM-YYYY");
    if (r.obtainedMarks != null && r.totalMarks != null && r.obtainedMarks > r.totalMarks) {
      errors.push("Marks are more than total");
    }
    if (r.regNo && (seen.get(r.regNo) ?? 0) > 1) errors.push("Reg. No. repeated in sheet");
    if (r.regNo && existing.has(r.regNo)) errors.push("Reg. No. already exists");
    return { ...r, errors };
  });
}

export async function buildTemplate(): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "GenZ Academy";
  const sheet = workbook.addWorksheet("Diplomas", { views: [{ state: "frozen", ySplit: 1 }] });
  sheet.columns = TEMPLATE_COLUMNS.map((c) => ({ header: c.header, key: c.field, width: c.width }));
  sheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  sheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF2B1B6B" } };
  sheet.addRow(Object.fromEntries(TEMPLATE_COLUMNS.map((c) => [c.field, c.example])));
  sheet.getColumn("issued").numFmt = "@";
  sheet.getColumn("regNo").numFmt = "@";
  return Buffer.from(await workbook.xlsx.writeBuffer());
}
