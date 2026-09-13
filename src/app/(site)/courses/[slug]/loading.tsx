export default function CourseLoading() {
  return (
    <div role="status" aria-label="Loading course" className="min-h-dvh">
      <div className="h-20 border-b border-line bg-white" />
      <div className="skeleton h-90" />
      <div className="mx-auto flex max-w-310 flex-wrap gap-10 px-6 pt-14">
        <div className="flex flex-[999_1_560px] flex-col gap-4">
          <div className="skeleton h-9 w-72 rounded-12" />
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="skeleton h-20 rounded-16" />
          ))}
        </div>
        <div className="skeleton h-105 flex-[1_1_320px] rounded-22" />
      </div>
    </div>
  );
}
