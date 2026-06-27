import { z } from "zod";
import { COURSE_KINDS } from "@/lib/constants";

const text = (max: number) => z.string().trim().max(max);

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().max(120).pipe(z.email("Enter a valid email address.")),
  password: z.string().min(1, "Enter your password.").max(200),
  remember: z.boolean(),
  next: z.string().trim().max(200).optional(),
});

export const courseInputSchema = z.object({
  title: text(120).min(2, "Enter a course title."),
  code: text(4)
    .min(1, "Enter a short code.")
    .regex(/^[A-Za-z0-9]+$/, "Use letters and numbers only.")
    .transform((v) => v.toUpperCase()),
  kind: z.enum(COURSE_KINDS),
  duration: text(40),
  fee: text(40),
  description: text(400),
  modules: z.array(text(120).min(1)).max(30),
  live: z.boolean(),
});
export type CourseInput = z.infer<typeof courseInputSchema>;

export const passwordChangeSchema = z
  .object({
    current: z.string().min(1, "Enter your current password."),
    next: z.string().min(8, "Use at least 8 characters.").max(200),
    confirm: z.string(),
  })
  .refine((v) => v.next === v.confirm, { path: ["confirm"], message: "Passwords do not match." });

export const regNoSchema = text(40)
  .min(1, "Enter a registration number.")
  .regex(/^[A-Za-z0-9-/ ]+$/, "Use letters, numbers and dashes only.")
  .transform((v) => v.toUpperCase().replace(/\s+/g, ""));

export const diplomaRowSchema = z.object({
  regNo: regNoSchema,
  studentName: text(120).min(1, "Name missing"),
  fatherName: text(120),
  course: text(120).min(1, "Course missing"),
  duration: text(40),
  grade: text(5).min(1, "Grade missing"),
  obtainedMarks: z.number().min(0).nullable(),
  totalMarks: z.number().positive().nullable(),
  issued: text(20).min(1, "Issue date missing"),
});

export const pdfDiplomaSchema = z.object({
  regNo: regNoSchema,
  studentName: text(120).min(1, "Enter the student's name."),
  fatherName: text(120),
  course: text(120).min(1, "Choose a course."),
  issueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose an issue date."),
});

/** First message for each field, for inline form errors. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
