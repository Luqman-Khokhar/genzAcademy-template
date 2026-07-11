import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CompactFooter } from "@/components/layout/SiteFooter";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import { CourseGridSkeleton } from "@/components/courses/CourseGridSkeleton";
import { HelpCta } from "@/components/courses/HelpCta";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { getLiveCourses } from "@/lib/data/courses";

export const metadata: Metadata = {
  title: "All courses",
  description: "Diplomas, professional and short computer courses in Your City. Every course ends with a verifiable diploma.",
};

const intro = (
  <>
    <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Courses" }]} className="text-lilac-300" />
    <h1 className="m-0 text-[clamp(2.375rem,4.6vw,3.625rem)] leading-[1.05] font-extrabold tracking-[-0.02em]">
      All <span className="italic-accent text-sun">courses</span>
    </h1>
    <p className="m-0 max-w-140 text-lg leading-relaxed text-lilac">
      From your first computer class to job-ready professional skills. Every course ends with a verifiable diploma.
    </p>
  </>
);

async function Catalog() {
  const courses = await getLiveCourses();
  return <CourseCatalog courses={courses} intro={intro} />;
}

export default function CoursesPage() {
  return (
    <>
      <SiteHeader active="courses" enrollHref="#help" />
      <Suspense
        fallback={
          <>
            <section className="bg-brand text-white">
              <div className="mx-auto flex max-w-310 flex-col gap-5 px-6 pt-11 pb-16">{intro}</div>
            </section>
            <CourseGridSkeleton count={9} className="mx-auto max-w-310 px-6 pt-8 pb-20" />
          </>
        }
      >
        <Catalog />
      </Suspense>
      <HelpCta />
      <CompactFooter />
    </>
  );
}
