import { Icon, type IconName } from "@/components/ui/Icon";

const AUDIENCE: { title: string; text: string; icon: IconName; tone: string }[] = [
  { title: "Students", text: "After matric or intermediate, wanting a skill that pays.", icon: "graduation", tone: "bg-brand-100 text-brand" },
  { title: "Future freelancers", text: "Planning to work for clients on Fiverr or Upwork.", icon: "monitor", tone: "bg-sky-100 text-sky" },
  { title: "Job seekers", text: "Aiming for office, design or developer roles.", icon: "briefcase", tone: "bg-accent-100 text-accent" },
];

export function Audience() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
      {AUDIENCE.map((a) => (
        <div key={a.title} className="card card-lift flex flex-col gap-3 rounded-18 p-6">
          <span className={`flex size-11.5 items-center justify-center rounded-12 ${a.tone}`}>
            <Icon name={a.icon} size={24} strokeWidth={1.9} />
          </span>
          <h3 className="m-0 text-17 font-extrabold">{a.title}</h3>
          <p className="m-0 text-15 leading-relaxed text-muted">{a.text}</p>
        </div>
      ))}
    </div>
  );
}
