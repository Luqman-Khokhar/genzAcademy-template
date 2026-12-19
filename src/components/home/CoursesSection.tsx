import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { getLiveCourses } from "@/lib/data/courses";

export async function CoursesSection() {
  const courses = await getLiveCourses();

  return (
    <section id="courses" aria-labelledby="courses-h" className="inout-scope relative">
      <div className="inout-panel dot-grid flex min-h-svh items-center bg-accent-50 py-16 sm:py-24 text-ink lg:py-28">
        <div className="inout-content mx-auto flex w-full max-w-310 flex-col gap-10 px-6">
          <CoursesPreview
            courses={courses}
            header={
              <div className="flex max-w-170 flex-col gap-5">
                <span className="brutal self-start -rotate-2 rounded-full bg-white px-4 py-1.5 text-13 font-extrabold tracking-[0.08em] uppercase">
                  ✦ Courses
                </span>
                <h2
                  id="courses-h"
                  className="m-0 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]"
                >
                  Pick a path, finish with{" "}
                  <span className="relative ml-[0.15em] inline-block whitespace-nowrap">
                    <span aria-hidden="true" className="brutal absolute inset-x-[-0.15em] inset-y-[0.06em] rotate-2 rounded-10 bg-brand" />
                    <span className="relative text-white">a diploma.</span>
                  </span>
                </h2>
                <p className="m-0 text-17 leading-relaxed font-medium text-ink/75">
                  Diplomas, pro skills and short courses, all taught hands-on in our own labs.
                </p>
              </div>
            }
          />
          <div className="flex justify-center">
            <Link
              href="/courses"
              className="group inline-flex items-center gap-3 rounded-full border-2 border-ink bg-sun py-2 pr-2 pl-6 text-base font-extrabold text-ink no-underline shadow-[5px_5px_0_var(--color-ink)] transition-[translate,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:text-ink hover:shadow-[7px_7px_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              View all courses
              <span className="flex size-10 items-center justify-center rounded-full bg-ink text-sun transition-transform duration-300 ease-out-soft group-hover:-rotate-45">
                <Icon name="arrowRight" size={18} strokeWidth={2.4} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
