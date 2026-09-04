import { Accordion } from "@/components/course-detail/Accordion";
import { Icon } from "@/components/ui/Icon";
import type { CourseModule } from "@/types";

export function CourseOutline({ modules }: { modules: CourseModule[] }) {
  if (modules.length === 0) {
    return (
      <p className="card m-0 p-6 text-15 text-muted">
        The full outline for this course is being finalised. Ask us on WhatsApp for the latest syllabus.
      </p>
    );
  }
  return (
    <Accordion
      variant="numbered"
      items={modules.map((m) => ({
        key: m.title,
        title: m.title,
        subtitle: m.meta || undefined,
        content:
          m.topics.length > 0 ? (
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-6 gap-y-2.5 px-6 pb-5.5 sm:pl-20">
              {m.topics.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-15 leading-normal text-body">
                  <Icon name="check" strokeWidth={2.6} className="mt-0.5 flex-none text-leaf" />
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 px-6 pb-5.5 text-15 text-muted sm:pl-20">Topics for this module are shared in class.</p>
          ),
      }))}
    />
  );
}
