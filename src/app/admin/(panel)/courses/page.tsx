import type { Metadata } from "next";
import { CoursesManager } from "@/components/admin/CoursesManager";
import { requireAdmin } from "@/lib/auth/session";
import { getAllCoursesForAdmin } from "@/lib/data/courses";

export const metadata: Metadata = { title: "Courses" };

export default async function CoursesAdminPage() {
  await requireAdmin();
  const courses = await getAllCoursesForAdmin();
  return <CoursesManager initialCourses={courses} />;
}
