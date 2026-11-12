import type { Metadata } from "next";
import { DiplomaImport } from "@/components/admin/DiplomaImport";
import { requireAdmin } from "@/lib/auth/session";
import { getAllCoursesForAdmin } from "@/lib/data/courses";
import { getRecentPdfDiplomas } from "@/lib/data/diplomas";

export const metadata: Metadata = { title: "Import diplomas" };

export default async function DiplomasAdminPage() {
  await requireAdmin();
  const [courses, recent] = await Promise.all([getAllCoursesForAdmin(), getRecentPdfDiplomas()]);
  return <DiplomaImport courseTitles={courses.map((c) => c.title)} recentPdfs={recent} />;
}
