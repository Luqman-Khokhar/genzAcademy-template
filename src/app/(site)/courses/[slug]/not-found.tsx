import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CompactFooter } from "@/components/layout/SiteFooter";

export default function CourseNotFound() {
  return (
    <>
      <SiteHeader active="courses" tone="light" />
      <main className="mx-auto flex max-w-155 flex-col items-center gap-4 px-6 py-30 text-center">
        <h1 className="m-0 text-4xl font-extrabold text-brand">Course not found</h1>
        <p className="m-0 text-17 leading-relaxed text-muted">
          This course may have been renamed or is no longer offered. Browse the full list instead.
        </p>
        <Link href="/courses" className="btn-solid mt-2 rounded-12 px-6 py-4">
          See all courses
        </Link>
      </main>
      <CompactFooter />
    </>
  );
}
