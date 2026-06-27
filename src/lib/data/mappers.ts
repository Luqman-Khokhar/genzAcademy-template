import { categoryOf, formatDiplomaDate } from "@/lib/format";
import type { CourseDTO, CourseKind, DiplomaDTO, DiplomaSource } from "@/types";

/* eslint-disable @typescript-eslint/no-explicit-any -- lean() documents are untyped plain objects */
export function toCourseDTO(doc: any): CourseDTO {
  const kind = doc.kind as CourseKind;
  return {
    id: String(doc._id),
    slug: doc.slug,
    code: doc.code,
    title: doc.title,
    kind,
    category: categoryOf(kind),
    description: doc.description ?? "",
    overview: doc.overview ?? "",
    duration: doc.duration ?? "",
    fee: doc.fee ?? "",
    color: doc.color ?? "#2B1B6B",
    students: doc.students ?? 0,
    live: !!doc.live,
    nextBatch: doc.nextBatch ?? "",
    classSize: doc.classSize ?? "",
    timings: doc.timings ?? "",
    modules: (doc.modules ?? []).map((m: any) => ({
      title: m.title,
      meta: m.meta ?? "",
      topics: [...(m.topics ?? [])],
    })),
    faqs: (doc.faqs ?? []).map((f: any) => ({ question: f.question, answer: f.answer })),
  };
}

export function toDiplomaDTO(doc: any): DiplomaDTO {
  const issued = doc.issuedAt instanceof Date ? doc.issuedAt : new Date(doc.issuedAt);
  return {
    regNo: doc.regNo,
    studentName: doc.studentName,
    fatherName: doc.fatherName ?? "",
    course: doc.course,
    duration: doc.duration ?? "",
    award: doc.award || "Diploma",
    grade: doc.grade ?? "",
    obtainedMarks: doc.obtainedMarks ?? null,
    totalMarks: doc.totalMarks ?? null,
    issued: formatDiplomaDate(issued),
    issuedISO: issued.toISOString(),
    source: doc.source as DiplomaSource,
    hasPdf: !!doc.pdfFile,
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */
