import Image from "next/image";
import { CopyButton } from "@/components/ui/CopyButton";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/lib/site";

const CONTACTS: { href: string; label: string; value: string; icon: IconName; tone: string; tilt: string }[] = [
  { href: site.phone.whatsapp, label: "Slide into our WhatsApp", value: site.phone.international, icon: "whatsapp", tone: "bg-mint", tilt: "hover:-rotate-1" },
  { href: `tel:${site.phone.tel}`, label: "Give us a call", value: site.phone.display, icon: "phone", tone: "bg-sun", tilt: "hover:rotate-1" },
  { href: `mailto:${site.email}`, label: "Drop an email", value: site.email, icon: "mail", tone: "bg-white", tilt: "hover:-rotate-1" },
];

/** Cartoon street map with the campus pin. */
function MapArt() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <span className="absolute inset-x-[-10%] top-[44%] h-8 -rotate-8 border-y-2 border-ink bg-white" />
      <span className="absolute inset-x-[-10%] top-[44%] mt-3.5 h-0 -rotate-8 border-t-2 border-dashed border-sun-600" />
      <span className="absolute inset-y-[-10%] left-[30%] w-5 rotate-12 border-x-2 border-ink bg-white" />
      <span className="absolute inset-y-[-10%] left-[74%] w-4 -rotate-6 border-x-2 border-ink bg-white" />
      <span className="absolute inset-x-[-10%] top-[16%] h-3.5 rotate-4 border-y-2 border-ink bg-white" />
      <span className="absolute top-[22%] left-[6%] h-22.5 w-37.5 rounded-24 border-2 border-ink bg-leaf-200" />
      <span className="absolute top-[60%] right-[6%] h-17.5 w-42.5 rounded-20 border-2 border-ink bg-leaf-200" />
      <span className="absolute top-[20%] left-[40%] h-15 w-22.5 rounded-10 border-2 border-ink bg-plum-100" />
      <span className="absolute top-[58%] left-[10%] h-15 w-27.5 rounded-10 border-2 border-ink bg-accent-50" />
      <span className="absolute top-[22%] left-[78%] size-20 rounded-10 border-2 border-ink bg-sky-200" />
    </div>
  );
}

/** Full-screen "visit us" band in the sticker style; opens in and closes out with scroll. */
export function Location() {
  return (
    <section id="location" aria-labelledby="location-h" data-inout="enter" data-pause-offscreen className="inout-scope relative">
      <div className="inout-panel dot-grid flex min-h-svh items-center bg-lilac py-16 sm:py-24 text-ink lg:py-28">
        <div className="inout-content mx-auto flex w-full max-w-310 flex-col gap-12 px-6">
          <div className="flex flex-col items-center gap-5 text-center">
            <span className="brutal inline-flex rotate-2 items-center gap-2 rounded-full bg-white px-4 py-1.5 text-13 font-extrabold tracking-[0.08em] uppercase">
              <Icon name="pin" size={16} strokeWidth={2.4} className="text-accent" />
              Visit us
            </span>
            <h2
              id="location-h"
              className="m-0 max-w-205 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]"
            >
              Pull up to the campus in{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span aria-hidden="true" className="brutal absolute inset-x-[-0.18em] inset-y-[0.06em] rotate-2 rounded-10 bg-sun" />
                <span className="relative">{site.city}.</span>
              </span>
            </h2>
            <p className="m-0 max-w-140 text-lg leading-relaxed font-medium text-ink/75">
              Walk in any day during class hours. We&apos;ll show you the labs and help you pick a course. No
              appointment needed.
            </p>
          </div>

          <div className="flex flex-wrap items-stretch gap-8">
            <div className="brutal relative flex min-h-110 min-w-0 flex-[999_1_560px] flex-col justify-end overflow-hidden rounded-24 bg-sky-100 shadow-[8px_8px_0_var(--color-ink)]">
              <MapArt />
              <span className="brutal absolute top-5 right-5 -rotate-6 rounded-full bg-accent px-3.5 py-1.5 text-12 font-extrabold tracking-[0.06em] text-white uppercase shadow-[3px_3px_0_var(--color-ink)]">
                Free campus tour ✦
              </span>
              <div className="absolute top-[25%] left-[54%] hidden sm:flex">
                <span className="inline-flex items-center gap-1.5 rounded-10 border-2 border-ink bg-white px-2.5 py-1 text-12 font-extrabold">
                  <Icon name="bank" size={14} strokeWidth={2.4} />
                  City Library
                </span>
              </div>
              <div className="absolute top-[48%] left-[44%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
                <span className="motion-pin brutal mb-2.5 flex items-center gap-2.5 rounded-14 bg-brand px-3.5 py-2.5 whitespace-nowrap text-white shadow-[4px_4px_0_var(--color-ink)]">
                  <Image src="/brand/logo.png" alt="" width={30} height={26} className="h-6.5 w-7.5 rounded-8 bg-white object-contain p-0.5" />
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-extrabold">{site.name}</span>
                    <span className="text-12 text-lilac-300">123 Main Street</span>
                  </span>
                </span>
                <span className="relative flex size-7 items-center justify-center">
                  <span aria-hidden="true" className="motion-pulse absolute size-7 rounded-full bg-accent" />
                  <span className="relative size-5 rounded-full border-[3px] border-ink bg-accent" />
                </span>
              </div>

              <div className="brutal relative m-3 flex flex-wrap items-center gap-4 rounded-18 bg-white px-5 py-4 sm:m-5">
                <span className="flex size-11.5 flex-none items-center justify-center rounded-full border-2 border-ink bg-accent text-white">
                  <Icon name="pin" size={22} strokeWidth={2.2} />
                </span>
                <span className="flex flex-[1_1_220px] flex-col gap-0.5">
                  <span className="text-base font-extrabold">{site.address.line1}</span>
                  <span className="text-sm text-muted">{site.address.line2}</span>
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={site.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal brutal-press inline-flex h-11.5 items-center gap-2 rounded-12 bg-brand px-4.5 text-15 font-extrabold text-white no-underline hover:text-white"
                  >
                    <Icon name="navigate" strokeWidth={2.2} />
                    Get directions
                  </a>
                  <CopyButton
                    value={site.address.full}
                    label="Copy address"
                    className="brutal brutal-press h-11.5 rounded-12 border-ink bg-white px-4 text-15 font-extrabold text-ink hover:bg-sun hover:text-ink"
                  />
                </div>
              </div>
            </div>

            <div id="contact" className="flex flex-[1_1_340px] flex-col gap-4">
              {CONTACTS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`brutal brutal-press group flex items-center gap-4 rounded-18 p-4.5 text-ink no-underline hover:text-ink ${c.tone} ${c.tilt}`}
                >
                  <span className="flex size-12 flex-none items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 ease-out-soft group-hover:-rotate-12">
                    <Icon name={c.icon} size={22} strokeWidth={2} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-13 font-bold text-ink/70">{c.label}</span>
                    <span className="text-17 font-extrabold [overflow-wrap:anywhere]">{c.value}</span>
                  </span>
                  <Icon
                    name="arrowRight"
                    size={22}
                    strokeWidth={2.4}
                    className="transition-transform duration-300 ease-out-soft group-hover:-rotate-45"
                  />
                </a>
              ))}
              <div className="brutal relative flex flex-1 flex-col gap-3.5 rounded-18 bg-ink p-5.5 text-white">
                <span className="brutal absolute -top-3.5 right-4 rotate-3 rounded-full bg-sun px-3 py-1 text-12 font-extrabold text-ink uppercase shadow-[3px_3px_0_var(--color-ink)]">
                  Walk-ins welcome
                </span>
                <span className="flex items-center gap-2.5 text-base font-extrabold">
                  <Icon name="clock" size={22} className="text-sun" />
                  Class timings
                </span>
                <dl className="m-0 flex flex-col text-15">
                  {site.timings.map((t, i) => (
                    <div
                      key={t.days}
                      className={`flex justify-between gap-3 py-2.5 ${i < site.timings.length - 1 ? "border-b border-white/15" : ""}`}
                    >
                      <dt className="text-lilac">{t.days}</dt>
                      <dd className="m-0 font-bold text-sun">{t.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
