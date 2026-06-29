import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { Course } from "@/lib/models/Course";
import { toCourseDTO } from "@/lib/data/mappers";
import type { CourseDTO } from "@/types";

export const COURSES_TAG = "courses";

const notDeleted = { deletedAt: null };

/** Live courses shown on the public website. */
export async function getLiveCourses(): Promise<CourseDTO[]> {
  "use cache";
  cacheTag(COURSES_TAG);
  cacheLife("hours");
  await connectDB();
  const docs = await Course.find({ ...notDeleted, live: true })
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();
  return docs.map(toCourseDTO);
}

export async function getCourseBySlug(slug: string): Promise<CourseDTO | null> {
  "use cache";
  cacheTag(COURSES_TAG, `course:${slug}`);
  cacheLife("hours");
  await connectDB();
  const doc = await Course.findOne({ ...notDeleted, live: true, slug: slug.toLowerCase() }).lean();
  return doc ? toCourseDTO(doc) : null;
}

/** Every saved course, including hidden ones. Admin only — callers must check the session. */
export async function getAllCoursesForAdmin(): Promise<CourseDTO[]> {
  await connectDB();
  const docs = await Course.find(notDeleted).sort({ sortOrder: 1, createdAt: 1 }).lean();
  return docs.map(toCourseDTO);
}
