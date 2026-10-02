import { PortalLookup } from "@/components/home/PortalLookup";

export function PortalSection() {
  return (
    <section id="portal" aria-labelledby="portal-h" className="mx-auto max-w-310 px-6 pt-25 pb-10">
      <div className="reveal relative flex flex-wrap items-center gap-12 overflow-hidden rounded-32 bg-sky px-6 py-10 text-white sm:p-14">
        <div aria-hidden="true" className="ring-deco -top-55 -right-40 size-140 border-sky-400" />
        <div aria-hidden="true" className="ring-deco -top-32.5 -right-17.5 size-95 border-sky-400" />
        <div aria-hidden="true" className="ring-deco -bottom-65 -left-60 size-105 border-sky-400" />
        <PortalLookup />
      </div>
    </section>
  );
}
