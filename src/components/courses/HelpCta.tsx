import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";

/** "Not sure which course" call to action. */
export function HelpCta() {
  return (
    <section id="help" className="reveal mx-auto max-w-310 px-6 pb-24">
      <div className="relative flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-28 bg-accent p-8 text-white sm:p-12">
        <div aria-hidden="true" className="ring-deco -right-25 -bottom-50 size-90 border-accent-400" />
        <div className="relative flex max-w-140 flex-col gap-2.5">
          <h2 className="m-0 text-34 leading-tight font-extrabold">
            Not sure which course is <span className="italic-accent">right for you?</span>
          </h2>
          <p className="m-0 text-17 leading-relaxed text-accent-50">
            Tell us your goal and we&apos;ll suggest the best course for it. No obligation.
          </p>
        </div>
        <div className="relative flex flex-wrap gap-3">
          <a
            href={site.phone.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn rounded-12 bg-white px-6 py-4 text-base text-accent-700 hover:bg-brand hover:text-white"
          >
            <Icon name="whatsapp" size={20} />
            Ask on WhatsApp
          </a>
          <Link
            href="/#location"
            className="btn rounded-12 border-[1.5px] border-white px-6 py-4 text-base text-white hover:bg-white hover:text-accent-700"
          >
            Visit the campus
          </Link>
        </div>
      </div>
    </section>
  );
}
