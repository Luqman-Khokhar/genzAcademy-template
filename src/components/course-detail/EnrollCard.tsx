import { Icon } from "@/components/ui/Icon";
import { feeLabel } from "@/lib/format";
import { site } from "@/lib/site";
import type { CourseDTO } from "@/types";

export function EnrollCard({ course }: { course: CourseDTO }) {
  const rows = [
    ["Duration", course.duration || "[Duration]"],
    ["Timings", course.timings || "Morning · Evening"],
    ["Next batch", course.nextBatch || "[Start date]"],
    ["Class size", course.classSize || "[XX] students"],
  ];
  const message = encodeURIComponent(`Hi, I'd like to enroll in ${course.title}. Please share the next batch details.`);

  return (
    <aside id="enroll" aria-label="Enroll" className="flex flex-[1_1_320px] flex-col gap-4 lg:sticky lg:top-25">
      <div className="flex flex-col gap-5 rounded-22 border border-line bg-white p-7">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted">Course fee</span>
          <span className="text-34 font-extrabold text-brand">{feeLabel(course.fee)}</span>
          <span className="text-13 text-muted">Installments available</span>
        </div>
        <dl className="m-0 flex flex-col text-15">
          {rows.map(([dt, dd], i) => (
            <div
              key={dt}
              className={`flex justify-between gap-3 border-t border-line-soft py-3 ${i === rows.length - 1 ? "border-b" : ""}`}
            >
              <dt className="text-muted">{dt}</dt>
              <dd className="m-0 text-right font-bold">{dd}</dd>
            </div>
          ))}
        </dl>
        <a href={`tel:${site.phone.tel}`} className="btn-solid h-13.5 rounded-12 text-base">
          Enroll now
        </a>
        <a
          href={`${site.phone.whatsapp}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn h-13.5 rounded-12 border-[1.5px] border-leaf text-base text-leaf hover:bg-leaf hover:text-white"
        >
          <Icon name="whatsapp" size={20} />
          Ask on WhatsApp
        </a>
        <span className="text-center text-13 text-muted">Seats are limited in each batch.</span>
      </div>
    </aside>
  );
}
