import { Badge } from "@/components/ui/badge";

export type ExperienceEntry = {
  company: string;
  role: string;
  location?: string | null;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  description: string;
  techUsed: string[];
};

type TimelineItemProps = {
  experience: ExperienceEntry;
};

export function TimelineItem({ experience }: TimelineItemProps) {
  return (
    <div className="group relative pl-8 pb-12 last:pb-0 sm:pl-10">
      {/* Dot */}
      <div className={`absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-accent bg-background transition-shadow duration-300 ${experience.current ? "animate-pulse-gold" : "group-hover:glow-gold-sm"}`} />

      <div className="rounded-xl border border-transparent p-5 -ml-1 transition-all duration-300 group-hover:border-border group-hover:bg-surface">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">{experience.role}</h3>
          <span className={`shrink-0 rounded-full px-3 py-0.5 text-xs font-medium ${experience.current ? "gradient-bg text-background" : "bg-surface text-muted"}`}>
            {experience.startDate} — {experience.current ? "Present" : experience.endDate}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-accent">
          {experience.company}
          {experience.location && (
            <span className="text-muted font-normal"> · {experience.location}</span>
          )}
        </p>
        <p className="mt-3 leading-relaxed text-muted">{experience.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {experience.techUsed.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
