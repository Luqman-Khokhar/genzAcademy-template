"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { CourseEditor } from "@/components/admin/CourseEditor";
import { PageHeading } from "@/components/admin/PageHeading";
import { StatCard } from "@/components/admin/StatCard";
import { Switch } from "@/components/admin/Switch";
import { CategoryFilter, type CategoryValue } from "@/components/courses/CategoryFilter";
import { Icon } from "@/components/ui/Icon";
import { deleteCourseAction, setCourseLiveAction } from "@/lib/actions/courses";
import { cn } from "@/lib/cn";
import { feeLabel, plural } from "@/lib/format";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/uiSlice";
import type { CourseDTO, CourseKind } from "@/types";

const KIND_BADGE: Record<CourseKind, string> = {
  Diploma: "bg-brand-100 text-brand",
  Certificate: "bg-sky-100 text-sky-700",
  Professional: "bg-accent-100 text-accent-700",
  "Short course": "bg-leaf-100 text-leaf-700",
};

export function CoursesManager({ initialCourses }: { initialCourses: CourseDTO[] }) {
  const [courses, setCourses] = useState(initialCourses);
  const [cat, setCat] = useState<CategoryValue>("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<{ open: boolean; course: CourseDTO | null; key: number }>({ open: false, course: null, key: 0 });
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [, start] = useTransition();
  const dispatch = useAppDispatch();

  const q = query.trim().toLowerCase();
  const rows = courses.filter(
    (c) => (cat === "all" || c.category === cat) && (!q || `${c.title} ${c.code}`.toLowerCase().includes(q)),
  );
  const live = courses.filter((c) => c.live).length;
  const students = courses.reduce((sum, c) => sum + c.students, 0);

  const openEditor = (course: CourseDTO | null) => {
    setConfirmId(null);
    setEditing((e) => ({ open: true, course, key: e.key + 1 }));
  };

  const toggleLive = (c: CourseDTO) => {
    const next = !c.live;
    setCourses((list) => list.map((x) => (x.id === c.id ? { ...x, live: next } : x)));
    setBusyId(c.id);
    start(async () => {
      const res = await setCourseLiveAction(c.id, next);
      setBusyId(null);
      if (res.ok) {
        dispatch(showToast(next ? `${c.title} is live on the website` : `${c.title} hidden from website`));
      } else {
        setCourses((list) => list.map((x) => (x.id === c.id ? { ...x, live: c.live } : x)));
        dispatch(showToast(res.error, "error"));
      }
    });
  };

  const remove = (c: CourseDTO) => {
    setBusyId(c.id);
    start(async () => {
      const res = await deleteCourseAction(c.id);
      setBusyId(null);
      setConfirmId(null);
      if (res.ok) {
        setCourses((list) => list.filter((x) => x.id !== c.id));
        dispatch(showToast(`${c.title} deleted`));
      } else {
        dispatch(showToast(res.error, "error"));
      }
    });
  };

  const onSaved = (saved: CourseDTO, message: string) => {
    setCourses((list) => (list.some((c) => c.id === saved.id) ? list.map((c) => (c.id === saved.id ? saved : c)) : [saved, ...list]));
    setEditing((e) => ({ ...e, open: false }));
    dispatch(showToast(message));
  };

  return (
    <>
      <PageHeading
        eyebrow="Website content"
        title="Courses"
        actions={
          <button type="button" onClick={() => openEditor(null)} className="btn-solid h-12 rounded-12 px-5 text-15">
            <Icon name="plus" strokeWidth={2.4} />
            Add course
          </button>
        }
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
        <StatCard label="Total courses" value={courses.length} />
        <StatCard label="Live on website" value={live} valueClassName="text-leaf" />
        <StatCard label="Hidden" value={courses.length - live} valueClassName="text-body" />
        <StatCard label="Students enrolled" value={students} valueClassName="text-brand" />
      </div>

      <section aria-label="Saved courses" className="overflow-hidden rounded-18 border border-line-strong bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-strong px-5 py-4">
          <CategoryFilter value={cat} onChange={setCat} />
          <div className="relative">
            <Icon name="search" strokeWidth={2.2} className="pointer-events-none absolute top-3 left-3 text-muted" />
            <label htmlFor="c-search" className="sr-only">
              Search courses
            </label>
            <input
              id="c-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses"
              className="field-input h-10.5 w-65 max-w-full pl-9.5 text-sm"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-245 border-collapse text-sm">
            <thead>
              <tr className="bg-canvas text-left text-body">
                <th scope="col" className="px-5 py-3 font-bold">Course</th>
                <th scope="col" className="px-3 py-3 font-bold">Category</th>
                <th scope="col" className="px-3 py-3 font-bold">Duration</th>
                <th scope="col" className="px-3 py-3 font-bold">Fee</th>
                <th scope="col" className="px-3 py-3 font-bold">Students</th>
                <th scope="col" className="px-3 py-3 font-bold">On website</th>
                <th scope="col" className="px-5 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className="border-t border-line-soft transition-colors hover:bg-brand-25">
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-3.5">
                      <span
                        className="flex size-11 flex-none items-center justify-center rounded-12 text-12 font-extrabold text-white"
                        style={{ backgroundColor: c.color }}
                      >
                        {c.code}
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="text-15 font-extrabold text-ink">{c.title}</span>
                        <span className="text-13 text-muted">{plural(c.modules.length, "module")}</span>
                      </span>
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className={cn("pill", KIND_BADGE[c.kind])}>{c.kind}</span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-body">{c.duration || "—"}</td>
                  <td className="px-3 py-3 font-bold whitespace-nowrap">{c.fee ? feeLabel(c.fee) : "—"}</td>
                  <td className="px-3 py-3 text-body">{c.students}</td>
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center gap-2.5">
                      <Switch
                        checked={c.live}
                        disabled={busyId === c.id}
                        onChange={() => toggleLive(c)}
                        label={`Show ${c.title} on website`}
                      />
                      <span className={cn("text-13 font-bold", c.live ? "text-leaf-700" : "text-body")}>
                        {c.live ? "Live" : "Hidden"}
                      </span>
                    </span>
                  </td>
                  <td className="px-5 py-2 text-right whitespace-nowrap">
                    {confirmId === c.id ? (
                      <span className="inline-flex animate-pop-in items-center gap-2 text-13 font-bold text-danger">
                        Delete?
                        <button
                          type="button"
                          onClick={() => remove(c)}
                          disabled={busyId === c.id}
                          className="btn h-9 rounded-8 bg-danger-500 px-3 text-13 text-white hover:bg-danger"
                        >
                          Delete
                        </button>
                        <button type="button" onClick={() => setConfirmId(null)} className="btn-neutral h-9 rounded-8 px-3 text-13">
                          Keep
                        </button>
                      </span>
                    ) : (
                      <span className="inline-flex gap-1">
                        {c.live ? (
                          <Link href={`/courses/${c.slug}`} target="_blank" aria-label={`View ${c.title} on website`} className="icon-btn text-body">
                            <Icon name="eye" size={19} />
                          </Link>
                        ) : (
                          <span className="icon-btn text-subtle" title="Hidden courses have no public page">
                            <Icon name="eyeOff" size={19} label={`${c.title} is hidden`} />
                          </span>
                        )}
                        <button type="button" onClick={() => openEditor(c)} aria-label={`Edit ${c.title}`} className="icon-btn border-0 bg-transparent text-brand">
                          <Icon name="pencil" size={19} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(c.id)}
                          aria-label={`Delete ${c.title}`}
                          className="icon-btn border-0 bg-transparent text-danger hover:bg-danger-100"
                        >
                          <Icon name="trash" size={19} />
                        </button>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="flex flex-col items-center gap-3 px-5 py-10 text-center text-15 text-muted">
            {courses.length === 0 ? "No courses yet. Add your first course to show it on the website." : "No courses match your search."}
            {courses.length === 0 && (
              <button type="button" onClick={() => openEditor(null)} className="btn-outline h-11 rounded-10 px-4 text-sm">
                Add course
              </button>
            )}
          </div>
        )}
        <div className="border-t border-line-strong px-5 py-3.5 text-sm text-muted">
          Showing {rows.length} of {courses.length} courses
        </div>
      </section>

      <CourseEditor
        key={editing.key}
        open={editing.open}
        course={editing.course}
        onClose={() => setEditing((e) => ({ ...e, open: false }))}
        onSaved={onSaved}
      />
    </>
  );
}
