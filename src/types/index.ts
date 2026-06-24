export type CourseKind = "Diploma" | "Certificate" | "Professional" | "Short course";
export type CourseCategory = "diploma" | "pro" | "short";

export interface CourseModule {
  title: string;
  meta: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

/** Client-safe course shape. */
export interface CourseDTO {
  id: string;
  slug: string;
  code: string;
  title: string;
  kind: CourseKind;
  category: CourseCategory;
  description: string;
  overview: string;
  duration: string;
  fee: string;
  color: string;
  students: number;
  live: boolean;
  nextBatch: string;
  classSize: string;
  timings: string;
  modules: CourseModule[];
  faqs: CourseFaq[];
}

export type DiplomaSource = "excel" | "pdf";

/** Client-safe diploma shape. */
export interface DiplomaDTO {
  regNo: string;
  studentName: string;
  fatherName: string;
  course: string;
  duration: string;
  award: string;
  grade: string;
  obtainedMarks: number | null;
  totalMarks: number | null;
  /** DD-MM-YYYY, as printed on the diploma. */
  issued: string;
  issuedISO: string;
  source: DiplomaSource;
  hasPdf: boolean;
}

/** Fields the certificate artwork needs. */
export interface CertificateData {
  regNo: string;
  studentName: string;
  fatherName: string;
  course: string;
  duration: string;
  award?: string;
  grade: string;
  obtainedMarks: string;
  totalMarks: string;
  issued: string;
}

export type ActionResult<T = undefined> =
  | { ok: true; message?: string; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export interface ImportRow {
  rowNumber: number;
  regNo: string;
  studentName: string;
  fatherName: string;
  course: string;
  duration: string;
  grade: string;
  obtainedMarks: number | null;
  totalMarks: number | null;
  issued: string;
  errors: string[];
}

export interface ImportPreview {
  fileName: string;
  rows: ImportRow[];
  matchedColumns: number;
  totalColumns: number;
}
