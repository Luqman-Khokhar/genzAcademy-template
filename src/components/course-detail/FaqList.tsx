import { Accordion } from "@/components/course-detail/Accordion";
import type { CourseFaq } from "@/types";

export function FaqList({ faqs }: { faqs: CourseFaq[] }) {
  return (
    <Accordion
      variant="faq"
      items={faqs.map((f) => ({
        key: f.question,
        title: f.question,
        content: <p className="m-0 px-5.5 pb-5 text-15 leading-[1.7] text-body">{f.answer}</p>,
      }))}
    />
  );
}
