import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin – GenZ" },
  robots: { index: false, follow: false },
};

/** Verifies the session, then renders the admin frame. */
async function AdminFrame({ children }: { children: ReactNode }) {
  const user = await requireAdmin();
  return (
    <div className="flex min-h-dvh flex-col bg-canvas-admin text-ink md:flex-row">
      <AdminSidebar user={{ name: user.name, email: user.email, role: user.role }} />
      <main className="flex min-w-0 flex-1 flex-col gap-6 px-4 pt-8 pb-16 sm:px-10">{children}</main>
    </div>
  );
}

function FrameSkeleton() {
  return (
    <div role="status" aria-label="Loading admin panel" className="flex min-h-dvh flex-col bg-canvas-admin md:flex-row">
      <div className="h-24 bg-brand md:h-auto md:w-67" />
      <div className="flex flex-1 flex-col gap-6 px-4 pt-8 sm:px-10">
        <div className="skeleton h-14 w-72 rounded-12" />
        <div className="skeleton h-24 rounded-16" />
        <div className="skeleton h-96 rounded-18" />
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<FrameSkeleton />}>
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}
