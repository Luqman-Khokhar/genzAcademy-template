"use client";

import { useState } from "react";
import { ExcelImport } from "@/components/admin/ExcelImport";
import { PdfUpload } from "@/components/admin/PdfUpload";
import { PageHeading } from "@/components/admin/PageHeading";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { DiplomaDTO } from "@/types";

type Tab = "excel" | "pdf";

export function DiplomaImport({ courseTitles, recentPdfs }: { courseTitles: string[]; recentPdfs: DiplomaDTO[] }) {
  const [tab, setTab] = useState<Tab>("excel");
  const tabClass = (on: boolean) =>
    cn(
      "inline-flex min-h-11 items-center gap-2 rounded-10 border-0 px-4 text-sm font-bold transition-colors duration-200",
      on ? "bg-brand text-white" : "bg-transparent text-body hover:bg-brand-50",
    );

  return (
    <>
      <PageHeading
        eyebrow="Diplomas / Import"
        title="Import diplomas"
        actions={
          <div role="tablist" aria-label="Import method" className="flex gap-1.5 rounded-14 border border-line-strong bg-white p-1.5">
            <button type="button" role="tab" id="tab-excel" aria-selected={tab === "excel"} aria-controls="panel-import" onClick={() => setTab("excel")} className={tabClass(tab === "excel")}>
              <Icon name="sheet" />
              Excel bulk import
            </button>
            <button type="button" role="tab" id="tab-pdf" aria-selected={tab === "pdf"} aria-controls="panel-import" onClick={() => setTab("pdf")} className={tabClass(tab === "pdf")}>
              <Icon name="file" />
              Upload PDF
            </button>
          </div>
        }
      />
      <div role="tabpanel" id="panel-import" aria-labelledby={`tab-${tab}`}>
        {/* Both stay mounted so switching tabs keeps work in progress. */}
        <div hidden={tab !== "excel"}>
          <ExcelImport />
        </div>
        <div hidden={tab !== "pdf"}>
          <PdfUpload courseTitles={courseTitles} recent={recentPdfs} />
        </div>
      </div>
    </>
  );
}
