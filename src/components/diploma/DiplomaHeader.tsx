import Link from "next/link";
import { Brand } from "@/components/layout/Brand";
import { Icon } from "@/components/ui/Icon";

export function DiplomaHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.75 origin-left scale-x-0 bg-accent" />
      <nav aria-label="Main" className="site-nav mx-auto flex max-w-310 flex-wrap items-center justify-between gap-4 px-6 py-3.5">
        <Brand subtitle="Diploma portal" logoClassName="size-12" />
        <Link
          href="/"
          className="btn group rounded-10 border-[1.5px] border-brand px-4 py-3 text-sm text-brand hover:bg-brand hover:text-white"
        >
          <Icon name="arrowLeft" strokeWidth={2.2} className="transition-transform duration-300 ease-out-soft group-hover:-translate-x-1" />
          Back to website
        </Link>
      </nav>
    </header>
  );
}
