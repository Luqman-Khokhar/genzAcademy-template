"use client";

import { useRef, useState, useTransition, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { requestPdfUploadAction, uploadPdfDiplomaAction } from "@/lib/actions/diplomas";
import { DIPLOMA_PDF_MAX_BYTES } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/uiSlice";
import type { DiplomaDTO } from "@/types";

interface PdfUploadProps {
  courseTitles: string[];
  recent: DiplomaDTO[];
}

const today = () => new Date().toISOString().slice(0, 10);

export function PdfUpload({ courseTitles, recent: initialRecent }: PdfUploadProps) {
  const [recent, setRecent] = useState(initialRecent);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [pending, start] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const dispatch = useAppDispatch();

  const pickFile = (f: File | undefined) => {
    setErrors((e) => ({ ...e, file: "" }));
    if (!f) return setFile(null);
    if (f.type && f.type !== "application/pdf") return setErrors((e) => ({ ...e, file: "That file isn't a PDF." }));
    if (f.size > DIPLOMA_PDF_MAX_BYTES) return setErrors((e) => ({ ...e, file: "The PDF is larger than 10 MB." }));
    setFile(f);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setFormError("");
    if (!file) {
      setErrors((er) => ({ ...er, file: "Attach the diploma PDF." }));
      return;
    }
    start(async () => {
      // 1. Ask for a signed URL, 2. upload the file straight to storage, 3. save the record.
      const ticket = await requestPdfUploadAction({ regNo: String(fd.get("regNo") ?? ""), size: file.size, type: file.type });
      if (!ticket.ok) {
        setErrors(ticket.fieldErrors ?? {});
        setFormError(ticket.error);
        return;
      }
      try {
        const put = await fetch(ticket.data.url, { method: "PUT", body: file, headers: { "Content-Type": "application/pdf" } });
        if (!put.ok) throw new Error(String(put.status));
      } catch {
        setFormError("The PDF couldn't be uploaded. Check your connection and try again.");
        return;
      }
      fd.set("fileKey", ticket.data.key);
      const res = await uploadPdfDiplomaAction(fd);
      if (res.ok) {
        setErrors({});
        setFile(null);
        formRef.current?.reset();
        setRecent((r) => [res.data, ...r].slice(0, 6));
        dispatch(showToast(res.message ?? "Diploma saved"));
      } else {
        setErrors(res.fieldErrors ?? {});
        setFormError(res.error);
      }
    });
  };

  const field = (name: string) => ({
    name,
    id: `p-${name}`,
    "aria-invalid": !!errors[name] || undefined,
    "aria-describedby": errors[name] ? `p-${name}-err` : undefined,
  });
  const err = (name: string) =>
    errors[name] ? (
      <span id={`p-${name}-err`} className="field-error">
        {errors[name]}
      </span>
    ) : null;

  return (
    <div className="flex animate-pop-in flex-wrap items-start gap-6">
      <form
        ref={formRef}
        onSubmit={submit}
        noValidate
        className="flex flex-[3_1_460px] flex-col gap-4.5 rounded-18 border border-line-strong bg-white p-5 sm:p-7"
      >
        <h2 className="m-0 text-xl font-extrabold">Attach a ready-made diploma</h2>
        {formError && (
          <p role="alert" className="m-0 flex items-start gap-2.5 rounded-12 bg-danger-100 px-3.5 py-3 text-sm font-semibold text-danger">
            <Icon name="alert" className="mt-px flex-none" />
            {formError}
          </p>
        )}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="p-regNo" className="field-label">Reg. No.</label>
            <input {...field("regNo")} type="text" placeholder="1200-087" maxLength={40} autoComplete="off" className="field-input" />
            {err("regNo")}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="p-studentName" className="field-label">Student name</label>
            <input {...field("studentName")} type="text" maxLength={120} autoComplete="off" className="field-input" />
            {err("studentName")}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="p-fatherName" className="field-label">
              Father&apos;s name <span className="font-normal text-muted">(optional)</span>
            </label>
            <input {...field("fatherName")} type="text" maxLength={120} autoComplete="off" className="field-input" />
            {err("fatherName")}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="p-course" className="field-label">Course</label>
            <select {...field("course")} defaultValue="" className="field-input px-3">
              <option value="" disabled>
                Choose a course
              </option>
              {courseTitles.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {err("course")}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="p-issueDate" className="field-label">Issue date</label>
            <input {...field("issueDate")} type="date" defaultValue={today()} className="field-input" />
            {err("issueDate")}
          </div>
        </div>

        <label
          htmlFor="p-file"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            pickFile(e.dataTransfer.files?.[0]);
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center gap-2.5 rounded-16 border-[1.5px] border-dashed bg-canvas p-8 text-center transition-colors hover:border-brand",
            errors.file ? "border-danger" : "border-subtle",
          )}
        >
          <span className="flex size-14 items-center justify-center rounded-14 bg-accent-100 text-accent">
            <Icon name="fileUp" size={28} strokeWidth={1.8} />
          </span>
          <span className="text-base font-bold">{file ? file.name : "Drop the diploma PDF here, or browse"}</span>
          <span className="text-13 text-muted">
            {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB · click to change` : "PDF only, up to 10 MB"}
          </span>
          <input
            id="p-file"
            type="file"
            accept="application/pdf"
            onChange={(e) => pickFile(e.target.files?.[0])}
            aria-describedby={errors.file ? "p-file-err" : undefined}
            className="sr-only"
          />
        </label>
        {err("file")}

        <div className="flex justify-end">
          <button type="submit" disabled={pending} className="btn-solid h-12 rounded-12 px-5.5 text-15">
            {pending && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-[2.5px] border-white border-t-transparent" />}
            {pending ? "Saving…" : "Save diploma"}
          </button>
        </div>
      </form>

      <section aria-labelledby="recent-h" className="flex flex-[2_1_300px] flex-col gap-1.5 rounded-18 border border-line-strong bg-white p-6">
        <h2 id="recent-h" className="m-0 mb-2 text-lg font-extrabold">
          Recent PDF uploads
        </h2>
        {recent.length === 0 ? (
          <p className="m-0 border-t border-line-soft pt-3 text-sm text-muted">
            No PDFs uploaded yet. Saved diplomas appear here.
          </p>
        ) : (
          <ul className="m-0 list-none p-0">
            {recent.map((d) => (
              <li key={d.regNo} className="flex items-center gap-3 border-t border-line-soft py-3">
                <span className="flex size-9.5 flex-none items-center justify-center rounded-10 bg-accent-100 text-11 font-extrabold text-accent-700">
                  PDF
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-bold">{d.studentName}</span>
                  <span className="truncate text-13 text-muted">
                    {d.regNo} · {d.course}
                  </span>
                </span>
                <a
                  href={`/api/diplomas/${encodeURIComponent(d.regNo)}/pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open diploma PDF for ${d.studentName}`}
                  className="icon-btn text-brand"
                >
                  <Icon name="eye" size={19} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
