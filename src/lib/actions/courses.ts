"use server";

import { updateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { Course } from "@/lib/models/Course";
import { requireAdmin } from "@/lib/auth/session";
import { COURSES_TAG } from "@/lib/data/courses";
import { toCourseDTO } from "@/lib/data/mappers";
import { COURSE_PALETTE } from "@/lib/constants";
import { slugify } from "@/lib/format";
import { courseInputSchema, fieldErrors, type CourseInput } from "@/lib/validation/schemas";
import type { ActionResult, CourseDTO } from "@/types";

const isObjectId = (id: string) => /^[a-f0-9]{24}$/i.test(id);

async function uniqueSlug(title: string, excludeId?: string) {
  const base = slugify(title) || "course";
  let slug = base;
  for (let i = 2; ; i++) {
    const clash = await Course.exists({
      slug,
      deletedAt: null,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    });
    if (!clash) return slug;
    slug = `${base}-${i}`;
  }
}

function toModules(titles: string[], existing: CourseDTO["modules"] = []) {
  // Keep topics/meta of modules that kept their title.
  return titles.map((title) => existing.find((m) => m.title === title) ?? { title, meta: "", topics: [] });
}

export async function saveCourseAction(id: string | null, input: CourseInput): Promise<ActionResult<CourseDTO>> {
  await requireAdmin();
  const parsed = courseInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Enter a course title and short code first.", fieldErrors: fieldErrors(parsed.error) };
  }
  const data = parsed.data;

  try {
    await connectDB();
    if (id) {
      if (!isObjectId(id)) return { ok: false, error: "Course not found." };
      const course = await Course.findOne({ _id: id, deletedAt: null });
      if (!course) return { ok: false, error: "Course not found." };
      const existing = toCourseDTO(course.toObject()).modules;
      if (course.title !== data.title) course.slug = await uniqueSlug(data.title, id);
      course.set({
        title: data.title,
        code: data.code,
        kind: data.kind,
        duration: data.duration,
        fee: data.fee,
        description: data.description,
        live: data.live,
        modules: toModules(data.modules, existing),
      });
      await course.save();
      updateTag(COURSES_TAG);
      return { ok: true, message: `${data.title} saved`, data: toCourseDTO(course.toObject()) };
    }

    const count = await Course.countDocuments({});
    const last = await Course.findOne({ deletedAt: null }).sort({ sortOrder: -1 }).lean();
    const course = await Course.create({
      ...data,
      slug: await uniqueSlug(data.title),
      color: COURSE_PALETTE[count % COURSE_PALETTE.length],
      modules: toModules(data.modules),
      sortOrder: (last?.sortOrder ?? 0) + 1,
    });
    updateTag(COURSES_TAG);
    return { ok: true, message: `${data.title} added`, data: toCourseDTO(course.toObject()) };
  } catch (err) {
    console.error("[courses] save failed", err);
    return { ok: false, error: "Couldn't save the course. Please try again." };
  }
}

export async function setCourseLiveAction(id: string, live: boolean): Promise<ActionResult> {
  await requireAdmin();
  if (!isObjectId(id)) return { ok: false, error: "Course not found." };
  try {
    await connectDB();
    const res = await Course.updateOne({ _id: id, deletedAt: null }, { $set: { live: !!live } });
    if (res.matchedCount === 0) return { ok: false, error: "Course not found." };
    updateTag(COURSES_TAG);
    return { ok: true, data: undefined };
  } catch (err) {
    console.error("[courses] toggle failed", err);
    return { ok: false, error: "Couldn't update the course. Please try again." };
  }
}

/** Soft delete: the record stays for history but disappears everywhere. */
export async function deleteCourseAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  if (!isObjectId(id)) return { ok: false, error: "Course not found." };
  try {
    await connectDB();
    const res = await Course.updateOne({ _id: id, deletedAt: null }, { $set: { deletedAt: new Date(), live: false } });
    if (res.matchedCount === 0) return { ok: false, error: "Course not found." };
    updateTag(COURSES_TAG);
    return { ok: true, data: undefined };
  } catch (err) {
    console.error("[courses] delete failed", err);
    return { ok: false, error: "Couldn't delete the course. Please try again." };
  }
}
