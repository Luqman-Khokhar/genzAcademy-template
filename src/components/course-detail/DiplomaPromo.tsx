import Link from "next/link";
import { Certificate } from "@/components/diploma/Certificate";
import { Icon } from "@/components/ui/Icon";
import { SAMPLE_CERTIFICATE } from "@/lib/diplomas/certificate";

export function DiplomaPromo({ course, duration }: { course: string; duration: string }) {
  return (
    <section
      aria-labelledby="diploma-h"
      className="reveal flex flex-wrap items-center gap-8 overflow-hidden rounded-24 bg-brand p-6 text-white sm:p-8"
    >
      <div className="flex flex-[1_1_260px] flex-col gap-3.5">
        <span className="eyebrow text-13 text-sun">On completion</span>
        <h2 id="diploma-h" className="m-0 text-28 leading-tight font-extrabold">
          Earn a diploma anyone can verify
        </h2>
        <p className="m-0 text-15 leading-relaxed text-lilac">
          Each diploma carries your student ID and a QR code. Employers can check it online in seconds.
        </p>
        <Link
          href="/diploma"
          className="inline-flex items-center gap-1.5 self-start py-1.5 text-15 font-bold text-sun no-underline hover:text-white"
        >
          See how verification works
          <Icon name="arrowRight" size={16} strokeWidth={2.2} />
        </Link>
      </div>
      <div className="flex flex-[1_1_320px] justify-center">
        <div className="w-full max-w-100 -rotate-2 overflow-hidden rounded-8">
          <Certificate
            idSuffix="promo"
            data={{ ...SAMPLE_CERTIFICATE, course, duration: duration && !duration.startsWith("[") ? duration : "[X] Months" }}
          />
        </div>
      </div>
    </section>
  );
}
