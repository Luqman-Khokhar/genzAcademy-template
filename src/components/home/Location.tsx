import Image from "next/image";
import { CopyButton } from "@/components/ui/CopyButton";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/lib/site";

const CONTACTS: { href: string; label: string; value: string; icon: IconName; tone: string }[] = [
  { href: site.phone.whatsapp, label: "WhatsApp", value: site.phone.international, icon: "whatsapp", tone: "bg-leaf-100 text-leaf" },
  { href: `tel:${site.phone.tel}`, label: "Call us", value: site.phone.display, icon: "phone", tone: "bg-brand-100 text-brand" },
  { href: `mailto:${site.email}`, label: "Email", value: site.email, icon: "mail", tone: "bg-sky-100 text-sky" },
];

/** Decorative street map with the campus pin. */
function MapArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <span className="absolute inset-x-[-10%] top-[44%] h-7.5 -rotate-8 bg-white" />
      <span className="absolute inset-x-[-10%] top-[44%] mt-3.5 h-0.5 -rotate-8 bg-sun/80" />
      <span className="absolute inset-y-[-10%] left-[30%] w-4.5 rotate-12 bg-white" />
      <span className="absolute inset-y-[-10%] left-[74%] w-3.5 -rotate-6 bg-white" />
      <span className="absolute inset-x-[-10%] top-[16%] h-3 rotate-4 bg-white" />
      <span className="absolute top-[22%] left-[6%] h-22.5 w-37.5 rounded-24 bg-leaf-150" />
      <span className="absolute top-[60%] right-[6%] h-17.5 w-42.5 rounded-20 bg-leaf-150" />
      <span className="absolute top-[20%] left-[40%] h-15 w-22.5 rounded-10 bg-sky-200" />
      <span className="absolute top-[58%] left-[10%] h-15 w-27.5 rounded-10 bg-sky-200" />
      <span className="absolute top-[22%] left-[78%] size-20 rounded-10 bg-sky-200" />
    </div>
  );
}

export function Location() {
  return (
    <section id="location" className="mx-auto flex max-w-310 flex-col gap-9 px-6 pt-25 pb-10">
      <div className="reveal flex flex-col items-center gap-4.5 text-center">
        <span className="eyebrow rounded-full bg-accent-100 px-4 py-2 text-13 text-accent-700">
          <Icon name="pin" size={16} strokeWidth={2.2} />
          Visit us
        </span>
        <h2 className="m-0 max-w-205 text-[clamp(2.25rem,4.4vw,3.625rem)] leading-[1.05] font-extrabold tracking-[-0.02em] text-brand">
          Come see the campus in{" "}
          <span className="italic-accent relative inline-block px-1 text-sky">
            {site.city}
            <svg
              className="motion-swoosh absolute inset-x-0 -bottom-2 h-3.5 w-full"
              aria-hidden="true"
              viewBox="0 0 200 20"
              preserveAspectRatio="none"
            >
              <path d="M3 14 C 50 4, 120 2, 197 9" fill="none" className="stroke-accent-300" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </span>
        </h2>
        <p className="m-0 max-w-140 text-lg leading-relaxed text-muted">
          Walk in any day during class hours. We&apos;ll show you the labs and help you pick a course.
        </p>
      </div>

      <div className="flex flex-wrap items-stretch gap-6">
        <div className="relative flex min-h-125 min-w-0 flex-[999_1_560px] flex-col justify-end overflow-hidden rounded-28 border border-sky-200 bg-sky-100">
          <MapArt />
          <div className="absolute top-[25%] left-[54%] hidden flex-col items-center sm:flex">
            <span className="inline-flex items-center gap-1.5 rounded-10 border border-leaf-200 bg-white px-2.5 py-1.5 text-12 font-bold text-leaf">
              <Icon name="bank" size={14} strokeWidth={2.2} />
              City Library
            </span>
          </div>
          <div className="absolute top-[48%] left-[44%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <span className="motion-pin mb-2.5 flex items-center gap-2.5 rounded-14 bg-brand px-3.5 py-2.5 whitespace-nowrap text-white">
              <Image src="/brand/logo.png" alt="" width={30} height={26} className="h-6.5 w-7.5 rounded-8 bg-white object-contain p-0.5" />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-extrabold">{site.name}</span>
                <span className="text-12 text-lilac-300">123 Main Street</span>
              </span>
            </span>
            <span className="relative flex size-7 items-center justify-center">
              <span aria-hidden="true" className="motion-pulse absolute size-7 rounded-full bg-accent" />
              <span className="relative size-4.5 rounded-full border-4 border-white bg-accent" />
            </span>
          </div>

          <div className="relative m-3 flex flex-wrap items-center gap-4 rounded-20 bg-white px-5 py-4.5 sm:m-5">
            <span className="flex size-11.5 flex-none items-center justify-center rounded-14 bg-accent-100 text-accent">
              <Icon name="pin" size={24} />
            </span>
            <span className="flex flex-[1_1_220px] flex-col gap-0.5">
              <span className="text-base font-extrabold">{site.address.line1}</span>
              <span className="text-sm text-muted">{site.address.line2}</span>
            </span>
            <div className="flex flex-wrap gap-2.5">
              <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-solid h-11.5 rounded-12 px-4.5 text-15">
                <Icon name="navigate" strokeWidth={2.2} />
                Get directions
              </a>
              <CopyButton value={site.address.full} label="Copy address" className="h-11.5 rounded-12 px-4 text-15" />
            </div>
          </div>
        </div>

        <div id="contact" className="flex flex-[1_1_340px] flex-col gap-3.5">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group card flex items-center gap-4 p-5 text-ink no-underline transition-[transform,border-color] duration-300 ease-out-soft hover:translate-x-1 hover:border-brand hover:text-ink"
            >
              <span
                className={`flex size-13 flex-none items-center justify-center rounded-16 transition-transform duration-300 ease-out-soft group-hover:scale-108 group-hover:-rotate-6 ${c.tone}`}
              >
                <Icon name={c.icon} size={26} strokeWidth={1.9} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-13 font-semibold text-muted">{c.label}</span>
                <span className="text-17 font-extrabold [overflow-wrap:anywhere]">{c.value}</span>
              </span>
              <Icon name="arrowRight" size={20} strokeWidth={2.2} className="text-brand transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
            </a>
          ))}
          <div className="flex flex-1 flex-col gap-3.5 rounded-20 bg-brand p-5.5 text-white">
            <span className="flex items-center gap-2.5 text-base font-extrabold">
              <Icon name="clock" size={22} className="text-sun" />
              Class timings
            </span>
            <dl className="m-0 flex flex-col text-15">
              {site.timings.map((t, i) => (
                <div
                  key={t.days}
                  className={`flex justify-between gap-3 py-2.5 ${i < site.timings.length - 1 ? "border-b border-brand-500" : ""}`}
                >
                  <dt className="text-lilac">{t.days}</dt>
                  <dd className="m-0 font-bold">{t.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
