import { skills } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function SkillsGrid() {
  return (
    <div className="mt-16">
      <ScrollReveal>
        <h2 className="text-2xl font-bold tracking-tight">
          <span className="gradient-text-subtle">Skills & Certifications</span>
        </h2>
      </ScrollReveal>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {skills.map((group, i) => (
          <ScrollReveal key={group.category} delay={i * 100}>
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight">
            <span className="gradient-text-subtle">Education</span>
          </h2>
          <div className="mt-6 rounded-xl border border-border bg-surface p-6 gold-border-hover card-hover">
            <h3 className="text-lg font-semibold">
              College Diploma in Protection, Security & Investigations
            </h3>
            <p className="mt-1 text-sm text-accent">Law & Security</p>
            <p className="mt-2 text-sm text-muted">
              Loyalist College, ON — Graduated April 2016
            </p>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
