import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CompactFooter } from "@/components/layout/SiteFooter";
import { CourseHero } from "@/components/course-detail/CourseHero";
import { CourseOutline } from "@/components/course-detail/CourseOutline";
import { Audience } from "@/components/course-detail/Audience";
import { DiplomaPromo } from "@/components/course-detail/DiplomaPromo";
import { FaqList } from "@/components/course-detail/FaqList";
import { EnrollCard } from "@/components/course-detail/EnrollCard";
import { RelatedCourses } from "@/components/course-detail/RelatedCourses";
import { getCourseBySlug, getLiveCourses } from "@/lib/data/courses";

export async function generateStaticParams() {
  const courses = await getLiveCourses();
  // Cache Components needs at least one param to validate the route.
  return courses.length ? courses.map((c) => ({ slug: c.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const course = await getCourseBySlug((await params).slug);
  if (!course) return { title: "Course not found" };
  return { title: course.title, description: course.description };
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const all = await getLiveCourses();
  const related = [
    ...all.filter((c) => c.id !== course.id && c.category === course.category),
    ...all.filter((c) => c.id !== course.id && c.category !== course.category),
  ].slice(0, 3);

  return (
    <>
      <SiteHeader active="courses" enrollHref="#enroll" />
      <CourseHero course={course} />
      <div className="mx-auto flex max-w-310 flex-wrap items-start gap-10 px-6 pt-14 pb-10">
        <main className="flex min-w-0 flex-[999_1_560px] flex-col gap-14">
          <section aria-labelledby="learn" className="reveal flex flex-col gap-5">
            <h2 id="learn" className="m-0 text-3xl font-extrabold tracking-[-0.01em] text-brand">
              What you&apos;ll learn
            </h2>
            <CourseOutline modules={course.modules} />
          </section>

          <section aria-labelledby="who" className="reveal flex flex-col gap-5">
            <h2 id="who" className="m-0 text-3xl font-extrabold tracking-[-0.01em] text-brand">
              Who this course is for
            </h2>
            <Audience />
          </section>

          <DiplomaPromo course={course.title} duration={course.duration} />

          {course.faqs.length > 0 && (
            <section aria-labelledby="faq" className="reveal flex flex-col gap-5">
              <h2 id="faq" className="m-0 text-3xl font-extrabold tracking-[-0.01em] text-brand">
                Questions students ask
              </h2>
              <FaqList faqs={course.faqs} />
            </section>
          )}
        </main>
        <EnrollCard course={course} />
      </div>
      <RelatedCourses courses={related} />
      <CompactFooter />
    </>
  );
}
