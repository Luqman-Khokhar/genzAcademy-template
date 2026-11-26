"use client";

import { useMemo, useState, useTransition, type ChangeEvent, type DragEvent } from "react";
import Link from "next/link";
import { ImportSteps } from "@/components/admin/ImportSteps";
import { Modal } from "@/components/admin/Modal";
import { StatCard } from "@/components/admin/StatCard";
import { Certificate } from "@/components/diploma/Certificate";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { previewImportAction, publishImportAction } from "@/lib/actions/diplomas";
import { cn } from "@/lib/cn";
import type { ImportPreview, ImportRow } from "@/types";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/uiSlice";

const PER_PAGE = 10;

export function ExcelImport() {
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [error, setError] = useState("");
  const [skip, setSkip] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [published, setPublished] = useState<{ published: number; skipped: number } | null>(null);
  const [previewRow, setPreviewRow] = useState<ImportRow | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, startUpload] = useTransition();
  const [publishing, startPublish] = useTransition();
  const dispatch = useAppDispatch();

  const rows = useMemo(() => preview?.rows ?? [], [preview]);
  const ready = rows.filter((r) => r.errors.length === 0);
  const broken = rows.length - ready.length;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? rows.filter((r) => `${r.regNo} ${r.studentName} ${r.fatherName} ${r.course}`.toLowerCase().includes(q))
    : rows;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const upload = (file: File | undefined) => {
    if (!file) return;
    setError("");
    setPublished(null);
    const fd = new FormData();
    fd.set("file", file);
    startUpload(async () => {
      const res = await previewImportAction(fd);
      if (res.ok) {
        setPreview(res.data);
        setPage(1);
        setQuery("");
        setSkip(true);
      } else {
        setError(res.error);
      }
    });
  };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    upload(e.target.files?.[0]);
    e.target.value = "";
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    upload(e.dataTransfer.files?.[0]);
  };

  const publish = () => {
    if (!preview || (!skip && broken > 0) || ready.length === 0) return;
    startPublish(async () => {
      const res = await publishImportAction(ready);
      if (res.ok) {
        setPublished(res.data);
        dispatch(showToast(res.message ?? "Diplomas published"));
      } else {
        dispatch(showToast(res.error, "error"));
      }
    });
  };

  const reset = () => {
    setPreview(null);
    setPublished(null);
    setError("");
  };

  const step = published ? 3 : preview ? 1 : 0;
  const publishLabel = publishing
    ? "Publishing…"
    : !skip && broken > 0
      ? `Fix ${broken} row${broken === 1 ? "" : "s"} to publish`
      : `Publish ${ready.length} diploma${ready.length === 1 ? "" : "s"}`;

  return (
    <div className="flex animate-pop-in flex-col gap-6">
      <ImportSteps step={step} />

      <div className="flex flex-wrap gap-4">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            "flex flex-[2_1_420px] flex-wrap items-center gap-4.5 rounded-18 border-[1.5px] border-dashed bg-white px-6 py-5.5 transition-colors",
            dragging ? "border-brand bg-brand-50" : "border-subtle",
          )}
        >
          <span className="flex size-14 items-center justify-center rounded-14 bg-leaf-100 text-leaf">
            {uploading ? (
              <span aria-hidden="true" className="size-6 animate-spin rounded-full border-[3px] border-leaf border-t-transparent" />
            ) : (
              <Icon name="sheet" size={28} strokeWidth={1.8} />
            )}
          </span>
          <span className="flex flex-[1_1_200px] flex-col gap-1">
            {preview ? (
              <>
                <span className="text-base font-bold">{preview.fileName}</span>
                <span className="text-sm text-muted">
                  {rows.length} rows · {preview.matchedColumns} of {preview.totalColumns} columns matched
                </span>
              </>
            ) : (
              <>
                <span className="text-base font-bold">{uploading ? "Reading the sheet…" : "Drop an Excel sheet here, or browse"}</span>
                <span className="text-sm text-muted">.xlsx only, up to 4 MB and 2,000 rows</span>
              </>
            )}
          </span>
          <label className="btn-neutral h-11 cursor-pointer rounded-10 px-4 text-sm">
            {preview ? "Replace file" : "Choose file"}
            <input
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={onFile}
              disabled={uploading}
              className="sr-only"
            />
          </label>
        </div>
        <a
          href="/api/admin/diplomas/template"
          className="card flex flex-[1_1_240px] items-center gap-3.5 rounded-18 px-6 py-5.5 text-ink no-underline transition-colors hover:border-sky hover:text-ink"
        >
          <span className="flex size-11 items-center justify-center rounded-12 bg-sky-100 text-sky">
            <Icon name="download" size={22} />
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-15 font-bold">Download Excel template</span>
            <span className="text-13 text-muted">Correct columns, ready to fill</span>
          </span>
        </a>
      </div>

      {error && (
        <p role="alert" className="m-0 flex items-start gap-2.5 rounded-14 bg-danger-100 px-5 py-4 text-15 font-semibold text-danger">
          <Icon name="alert" className="mt-0.5 flex-none" />
          {error}
        </p>
      )}

      {!preview && !error && (
        <div className="card flex flex-col items-center gap-2 rounded-18 px-6 py-12 text-center">
          <span className="text-17 font-extrabold">No sheet uploaded yet</span>
          <p className="m-0 max-w-120 text-15 text-muted">
            Download the template, fill one row per student, then upload it here. You&apos;ll review every row before
            anything goes live.
          </p>
        </div>
      )}

      {preview && (
        <>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
            <StatCard label="Rows in sheet" value={rows.length} />
            <StatCard label="Ready to publish" value={ready.length} valueClassName="text-leaf" />
            <StatCard label="Need fixing" value={broken} valueClassName={broken ? "text-danger" : "text-body"} />
          </div>

          <div className="overflow-hidden rounded-18 border border-line-strong bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-strong px-5 py-4">
              <h2 className="m-0 text-lg font-extrabold">Preview</h2>
              <label htmlFor="search-rows" className="sr-only">
                Search rows
              </label>
              <input
                id="search-rows"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by name or ID"
                className="field-input h-10.5 w-65 max-w-full text-sm"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-245 border-collapse text-sm">
                <thead>
                  <tr className="bg-canvas text-left text-body">
                    {["Reg. No.", "Name", "Father's name", "Course", "Duration", "Grade", "Marks", "Status"].map((h, i) => (
                      <th key={h} scope="col" className={cn("py-3 font-bold", i === 0 ? "px-5" : "px-3")}>
                        {h}
                      </th>
                    ))}
                    <th scope="col" className="px-5 py-3">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((r) => {
                    const bad = r.errors.length > 0;
                    return (
                      <tr key={`${r.rowNumber}-${r.regNo}`} className="border-t border-line-soft transition-colors hover:bg-canvas">
                        <td className="px-5 py-3.5 font-bold">{r.regNo || "—"}</td>
                        <td className="px-3 py-3.5">{r.studentName || "—"}</td>
                        <td className="px-3 py-3.5 text-body">{r.fatherName || "—"}</td>
                        <td className="px-3 py-3.5">{r.course || "—"}</td>
                        <td className="px-3 py-3.5 text-body">{r.duration || "—"}</td>
                        <td className={cn("px-3 py-3.5 font-bold", !r.grade && "text-danger")}>{r.grade || "—"}</td>
                        <td className="px-3 py-3.5 whitespace-nowrap text-body">
                          {r.obtainedMarks ?? "—"} / {r.totalMarks ?? "—"}
                        </td>
                        <td className="px-3 py-3.5">
                          <span
                            title={r.errors.join(", ")}
                            className={cn("pill", bad ? "bg-danger-100 text-danger" : "bg-leaf-100 text-leaf-700")}
                          >
                            {bad ? r.errors[0] : "Ready"}
                            {r.errors.length > 1 && ` +${r.errors.length - 1}`}
                          </span>
                        </td>
                        <td className="px-5 py-2 text-right">
                          <button
                            type="button"
                            onClick={() => setPreviewRow(r)}
                            aria-label={`Preview diploma for ${r.studentName || r.regNo}`}
                            className="icon-btn border-0 bg-transparent text-brand"
                          >
                            <Icon name="eye" size={20} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {shown.length === 0 && (
                    <tr>
                      <td colSpan={9} className="px-5 py-10 text-center text-15 text-muted">
                        No rows match &ldquo;{query}&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-strong px-5 py-3.5 text-sm text-muted">
              <span>
                Showing {shown.length} of {filtered.length} rows
              </span>
              {totalPages > 1 && <Pagination page={current} totalPages={totalPages} onPage={setPage} label="Preview pages" />}
            </div>
          </div>

          {published ? (
            <div role="status" className="flex flex-wrap items-center justify-between gap-4 rounded-14 bg-leaf-100 px-5 py-4 text-15 font-bold text-leaf-700">
              <span>
                {published.published} diploma{published.published === 1 ? "" : "s"} published
                {published.skipped > 0 && `, ${published.skipped} skipped`}. Students can now find them in the diploma
                portal.
              </span>
              <span className="flex gap-2.5">
                <Link href="/diploma" target="_blank" className="btn-outline h-11 rounded-10 px-4 text-sm">
                  Open portal
                </Link>
                <button type="button" onClick={reset} className="btn-brand h-11 rounded-10 px-4 text-sm">
                  Import another sheet
                </button>
              </span>
            </div>
          ) : (
            <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-4 rounded-18 border border-line-strong bg-white px-5 py-4">
              {broken > 0 ? (
                <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-15 font-semibold">
                  <input
                    type="checkbox"
                    checked={skip}
                    onChange={(e) => setSkip(e.target.checked)}
                    className="size-5 accent-brand"
                  />
                  Skip the {broken} row{broken === 1 ? "" : "s"} with errors
                </label>
              ) : (
                <span className="flex items-center gap-2 text-15 font-semibold text-leaf-700">
                  <Icon name="check" strokeWidth={2.6} />
                  Every row is ready
                </span>
              )}
              <div className="flex flex-wrap gap-2.5">
                <button type="button" onClick={reset} className="btn-neutral h-12 rounded-12 px-5 text-15">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={publish}
                  disabled={publishing || ready.length === 0 || (!skip && broken > 0)}
                  className="btn-solid h-12 rounded-12 px-5.5 text-15"
                >
                  {publishLabel}
                </button>
              </div>
            </div>
          )}
        </>
      )}

      <Modal
        open={!!previewRow}
        onClose={() => setPreviewRow(null)}
        title={previewRow ? `Preview · ${previewRow.studentName || previewRow.regNo}` : "Preview"}
        description={previewRow?.errors.length ? `Fix before publishing: ${previewRow.errors.join(", ")}` : "How this diploma will look"}
      >
        {previewRow && (
          <div className="overflow-hidden rounded-8 outline outline-line-strong">
            <Certificate
              idSuffix="import-preview"
              data={{
                regNo: previewRow.regNo || "—",
                studentName: previewRow.studentName || "—",
                fatherName: previewRow.fatherName,
                course: previewRow.course,
                duration: previewRow.duration,
                grade: previewRow.grade || "—",
                obtainedMarks: previewRow.obtainedMarks == null ? "—" : String(previewRow.obtainedMarks),
                totalMarks: previewRow.totalMarks == null ? "—" : String(previewRow.totalMarks),
                issued: previewRow.issued,
              }}
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
