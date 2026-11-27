import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CompactFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader tone="light" />
      <main className="mx-auto flex max-w-155 flex-col items-center gap-4 px-6 py-30 text-center">
        <span className="text-6xl font-extrabold text-brand-200">404</span>
        <h1 className="m-0 text-4xl font-extrabold text-brand">Page not found</h1>
        <p className="m-0 text-17 leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-solid rounded-12 px-6 py-4">
            Go to home
          </Link>
          <Link href="/courses" className="btn-outline rounded-12 px-6 py-4">
            Browse courses
          </Link>
        </div>
      </main>
      <CompactFooter />
    </>
  );
}
