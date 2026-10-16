"use client";

import { Certificate } from "@/components/diploma/Certificate";
import { CopyButton } from "@/components/ui/CopyButton";
import { Icon } from "@/components/ui/Icon";
import { diplomaToCertificate } from "@/lib/diplomas/certificate";
import { diplomaVerifyUrl } from "@/lib/site";
import type { DiplomaDTO } from "@/types";

export function DiplomaResult({ diploma }: { diploma: DiplomaDTO }) {
  const pdfUrl = `/api/diplomas/${encodeURIComponent(diploma.regNo)}/pdf`;
  const marks =
    diploma.obtainedMarks != null && diploma.totalMarks != null ? `${diploma.obtainedMarks} / ${diploma.totalMarks}` : "—";
  const facts = [
    ["Father's name", diploma.fatherName || "—"],
    ["Grade", diploma.grade || "—"],
    ["Issued on", diploma.issued],
    ["Marks obtained", marks],
  ];

  const print = () => {
    if (diploma.hasPdf) window.open(pdfUrl, "_blank", "noopener");
    else window.print();
  };

  return (
    <div className="animate-rise flex flex-col gap-6">
      <div className="card flex flex-wrap items-center justify-between gap-4.5 px-6 py-5">
        <div className="flex items-center gap-4">
          <span className="flex size-13 flex-none items-center justify-center rounded-14 bg-leaf-100 text-leaf">
            <Icon name="shieldCheck" size={26} />
          </span>
          <div className="flex flex-col gap-1">
            <span className="flex flex-wrap items-center gap-2.5">
              <span className="text-xl font-extrabold">{diploma.studentName}</span>
              <span className="pill bg-leaf-100 text-leaf-700">Verified diploma</span>
              <span className="pill bg-brand-100 text-brand">
                {diploma.source === "pdf" ? "Uploaded PDF" : "Generated from Excel"}
              </span>
            </span>
            <span className="text-sm text-muted">
              {[diploma.course, diploma.duration, `Reg. No. ${diploma.regNo}`].filter(Boolean).join(" · ")}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <CopyButton
            value={diplomaVerifyUrl(diploma.regNo)}
            label="Copy verify link"
            copiedLabel="Link copied"
            toast="Verification link copied"
            icon="link"
            className="h-12 rounded-12 border-field px-4.5 text-15 text-ink hover:border-brand"
          />
          <button type="button" onClick={print} className="btn-outline h-12 rounded-12 px-4.5 text-15">
            <Icon name="printer" />
            Print
          </button>
          <a href={`${pdfUrl}?download=1`} className="btn-brand h-12 rounded-12 px-5 text-15">
            <Icon name="download" strokeWidth={2.2} />
            Download PDF
          </a>
        </div>
      </div>

      <div className="overflow-x-auto rounded-24 bg-well p-4 sm:p-8">
        <div className="print-area mx-auto w-full max-w-250 overflow-hidden rounded-sm outline outline-line-strong">
          {diploma.hasPdf ? (
            <iframe
              src={`${pdfUrl}#toolbar=0&view=FitH`}
              title={`Diploma of ${diploma.studentName}`}
              className="block aspect-[780/540] w-full border-0 bg-white"
            />
          ) : (
            <Certificate data={diplomaToCertificate(diploma)} idSuffix="portal" />
          )}
        </div>
      </div>

      <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
        {facts.map(([dt, dd]) => (
          <div key={dt} className="flex flex-col gap-1 rounded-16 border border-line bg-white px-5 py-4.5">
            <dt className="text-13 text-muted">{dt}</dt>
            <dd className="m-0 font-bold">{dd}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
