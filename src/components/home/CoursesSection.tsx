import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { getLiveCourses } from "@/lib/data/courses";

export async function CoursesSection() {
  const courses = await getLiveCourses();

  return (
    <section id="courses" className="mx-auto flex max-w-310 flex-col gap-9 px-6 pt-30 pb-10">
      <CoursesPreview
        courses={courses}
        header={
          <div className="reveal flex max-w-155 flex-col gap-3.5">
            <span className="eyebrow text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              Courses
            </span>
            <h2 className="m-0 text-[clamp(2.125rem,3.6vw,2.75rem)] leading-tight font-extrabold tracking-[-0.02em] text-brand">
              Pick a path, finish with a diploma
            </h2>
            <p className="m-0 text-17 leading-relaxed text-muted">
              Diplomas, professional skills and short courses, all taught hands-on in our own labs.
            </p>
          </div>
        }
      />
      <div className="mt-2 flex justify-center">
        <Link href="/courses" className="btn-outline btn-go rounded-12 px-7 py-4 text-base">
          View all courses
          <Icon name="arrowRight" strokeWidth={2.2} />
        </Link>
      </div>
    </section>
  );
}
