"use client";

import { useState, useTransition, type KeyboardEvent } from "react";
import { Modal } from "@/components/admin/Modal";
import { Switch } from "@/components/admin/Switch";
import { Icon } from "@/components/ui/Icon";
import { saveCourseAction } from "@/lib/actions/courses";
import { COURSE_KINDS } from "@/lib/constants";
import type { CourseDTO, CourseKind } from "@/types";

interface Draft {
  title: string;
  code: string;
  kind: CourseKind;
  duration: string;
  fee: string;
  description: string;
  modules: string[];
  live: boolean;
}

const EMPTY: Draft = { title: "", code: "", kind: "Professional", duration: "", fee: "", description: "", modules: [], live: true };

const toDraft = (c: CourseDTO | null): Draft =>
  c
    ? { title: c.title, code: c.code, kind: c.kind, duration: c.duration, fee: c.fee, description: c.description, modules: c.modules.map((m) => m.title), live: c.live }
    : EMPTY;

interface CourseEditorProps {
  open: boolean;
  course: CourseDTO | null;
  onClose: () => void;
  onSaved: (course: CourseDTO, message: string) => void;
}

/** Drawer form for adding or editing a course. Remounted per course via `key`. */
export function CourseEditor({ open, course, onClose, onSaved }: CourseEditorProps) {
  const [draft, setDraft] = useState<Draft>(() => toDraft(course));
  const [newModule, setNewModule] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, start] = useTransition();

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const addModule = () => {
    const v = newModule.trim();
    if (!v || draft.modules.includes(v)) return;
    set("modules", [...draft.modules, v]);
    setNewModule("");
  };

  const save = () => {
    if (!draft.title.trim() || !draft.code.trim()) {
      setErrors({
        ...(draft.title.trim() ? {} : { title: "Enter a course title." }),
        ...(draft.code.trim() ? {} : { code: "Enter a short code." }),
      });
      setFormError("Enter a course title and short code first.");
      return;
    }
    setFormError("");
    start(async () => {
      const res = await saveCourseAction(course?.id ?? null, draft);
      if (res.ok) onSaved(res.data, res.message ?? "Saved");
      else {
        setErrors(res.fieldErrors ?? {});
        setFormError(res.error);
      }
    });
  };

  const input = (key: keyof Draft) => ({
    id: `f-${key}`,
    "aria-invalid": !!errors[key] || undefined,
    "aria-describedby": errors[key] ? `f-${key}-err` : undefined,
  });
  const err = (key: string) =>
    errors[key] ? (
      <span id={`f-${key}-err`} className="field-error">
        {errors[key]}
      </span>
    ) : null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="drawer"
      title={course ? "Edit course" : "New course"}
      description="Changes appear on the website after saving."
      footer={
        <>
          <button type="button" onClick={onClose} className="btn-neutral h-12 rounded-12 px-5 text-15">
            Cancel
          </button>
          <button type="button" onClick={save} disabled={pending} className="btn-brand h-12 rounded-12 px-5.5 text-15">
            {pending ? "Saving…" : course ? "Save changes" : "Add course"}
          </button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3.5">
        <div className="col-span-2 flex flex-col gap-2">
          <label htmlFor="f-title" className="field-label">Course title</label>
          <input {...input("title")} type="text" value={draft.title} onChange={(e) => set("title", e.target.value)} placeholder="Web Development" maxLength={120} className="field-input" />
          {err("title")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="f-code" className="field-label">Short code</label>
          <input {...input("code")} type="text" value={draft.code} onChange={(e) => set("code", e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} placeholder="WEB" maxLength={4} className="field-input" />
          {err("code")}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="f-kind" className="field-label">Category</label>
          <select {...input("kind")} value={draft.kind} onChange={(e) => set("kind", e.target.value as CourseKind)} className="field-input px-3">
            {COURSE_KINDS.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="f-duration" className="field-label">Duration</label>
          <input {...input("duration")} type="text" value={draft.duration} onChange={(e) => set("duration", e.target.value)} placeholder="6 Months" maxLength={40} className="field-input" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="f-fee" className="field-label">Fee (PKR)</label>
          <input {...input("fee")} type="text" inputMode="numeric" value={draft.fee} onChange={(e) => set("fee", e.target.value)} placeholder="15,000" maxLength={40} className="field-input" />
        </div>
        <div className="col-span-2 flex flex-col gap-2">
          <label htmlFor="f-description" className="field-label">Short description</label>
          <textarea {...input("description")} rows={3} value={draft.description} onChange={(e) => set("description", e.target.value)} maxLength={400} className="field-input h-auto resize-y py-3 leading-relaxed" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="field-label">Course outline</span>
        {draft.modules.length === 0 && <span className="text-13 text-muted">No modules yet. Add the first one below.</span>}
        <ol className="m-0 flex list-none flex-col gap-2 p-0">
          {draft.modules.map((m, i) => (
            <li key={m} className="flex items-center gap-3 rounded-10 border border-line-strong px-2.5 py-2 text-15">
              <span className="flex size-6.5 flex-none items-center justify-center rounded-8 bg-brand-100 text-13 font-extrabold text-brand">{i + 1}</span>
              <span className="flex-1">{m}</span>
              <button
                type="button"
                aria-label={`Remove ${m}`}
                onClick={() => set("modules", draft.modules.filter((x) => x !== m))}
                className="icon-btn size-9 border-0 bg-transparent text-muted"
              >
                <Icon name="close" size={16} strokeWidth={2.4} />
              </button>
            </li>
          ))}
        </ol>
        <div className="flex gap-2">
          <label htmlFor="f-mod" className="sr-only">New module</label>
          <input
            id="f-mod"
            type="text"
            value={newModule}
            onChange={(e) => setNewModule(e.target.value)}
            onKeyDown={(e: KeyboardEvent) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addModule();
              }
            }}
            placeholder="Add a module, like Photoshop basics"
            maxLength={120}
            className="field-input h-11 min-w-0 flex-1 border-dashed border-subtle text-sm"
          />
          <button type="button" onClick={addModule} className="btn-outline h-11 rounded-10 px-3.5 text-sm">
            Add
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-12 bg-canvas px-4 py-3.5">
        <span className="flex flex-col gap-0.5">
          <span className="text-15 font-bold">Show on website</span>
          <span className="text-13 text-muted">Hidden courses stay saved but aren&apos;t listed.</span>
        </span>
        <Switch size="lg" checked={draft.live} onChange={(v) => set("live", v)} label="Show on website" />
      </div>

      {formError && (
        <span role="alert" className="text-sm font-semibold text-danger">
          {formError}
        </span>
      )}
    </Modal>
  );
}
