import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { Icon } from "@/components/ui/Icon";
import { env } from "@/lib/env";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-wrap bg-canvas-admin text-ink">
      <section
        aria-label={site.name}
        className="relative flex min-h-80 flex-[1_1_460px] flex-col justify-between gap-8 overflow-hidden bg-brand p-8 text-white sm:p-12"
      >
        <div aria-hidden="true" className="ring-deco motion-ring -right-55 -bottom-55 size-155 border-brand-500" />
        <div aria-hidden="true" className="ring-deco motion-ring-rev -right-30 -bottom-30 size-105 border-brand-500" />
        <Link
          href="/"
          className="relative inline-flex items-center gap-2 self-start py-2 text-sm font-bold text-lilac no-underline hover:text-white"
        >
          <Icon name="arrowLeft" strokeWidth={2.2} />
          Back to website
        </Link>
        <div className="relative flex max-w-110 flex-col gap-5.5">
          <span className="motion-float flex size-26 items-center justify-center rounded-28 bg-white">
            <Image src="/brand/logo.png" alt="" width={80} height={66} className="h-16.5 w-20 object-contain" />
          </span>
          <h1 className="m-0 text-[clamp(2.125rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.02em]">
            GenZ <span className="italic-accent text-sun">admin panel</span>
          </h1>
          <p className="m-0 text-17 leading-relaxed text-lilac">
            Import diplomas, manage courses and keep the website up to date.
          </p>
        </div>
        <span className="relative text-13 text-lilac-500">© 2026 {site.name}, {site.city}</span>
      </section>

      <main className="relative flex flex-[1_1_460px] items-center justify-center px-6 py-12">
        <Suspense fallback={<div className="skeleton h-110 w-full max-w-105 rounded-24" />}>
          <LoginForm demo={env.demo} />
        </Suspense>
      </main>
    </div>
  );
}
