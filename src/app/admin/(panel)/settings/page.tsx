import type { Metadata } from "next";
import { PageHeading } from "@/components/admin/PageHeading";
import { PasswordForm } from "@/components/admin/PasswordForm";
import { StatCard } from "@/components/admin/StatCard";
import { requireAdmin } from "@/lib/auth/session";
import { getDiplomaStats } from "@/lib/data/diplomas";
import { initials } from "@/lib/format";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireAdmin();
  const stats = await getDiplomaStats();

  return (
    <>
      <PageHeading eyebrow="Account" title="Settings" />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
        <StatCard label="Diplomas published" value={stats.total} valueClassName="text-brand" />
        <StatCard label="From Excel" value={stats.excel} valueClassName="text-leaf" />
        <StatCard label="Uploaded PDFs" value={stats.pdf} valueClassName="text-accent" />
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <section aria-labelledby="acct-h" className="flex flex-[1_1_300px] flex-col gap-4 rounded-18 border border-line-strong bg-white p-6">
          <h2 id="acct-h" className="m-0 text-lg font-extrabold">
            My account
          </h2>
          <div className="flex items-center gap-3.5">
            <span className="flex size-14 flex-none items-center justify-center rounded-full bg-sun text-lg font-extrabold text-sun-ink">
              {initials(user.name)}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-17 font-extrabold">{user.name}</span>
              <span className="truncate text-sm text-muted">{user.email}</span>
              <span className="mt-1 self-start pill bg-brand-100 text-brand">
                {user.role === "admin" ? "Administrator" : "Teacher"}
              </span>
            </span>
          </div>
        </section>

        <section aria-labelledby="pw-h" className="flex flex-[2_1_380px] flex-col gap-4 rounded-18 border border-line-strong bg-white p-6">
          <h2 id="pw-h" className="m-0 text-lg font-extrabold">
            Change password
          </h2>
          <PasswordForm />
        </section>
      </div>
    </>
  );
}
