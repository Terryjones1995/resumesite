import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Technical Background",
  description:
    "Taylor Dunning's software engineering skills: JavaScript, TypeScript, React, Next.js, Python, PostgreSQL. Web development company owner building full-stack applications and custom investigation tools.",
};

const techSkills = [
  {
    category: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Next.js", "Node.js", "Tailwind CSS", "Express"],
  },
  {
    category: "Databases & Infrastructure",
    items: ["PostgreSQL", "Neon", "MongoDB", "REST APIs", "Git", "Vercel"],
  },
  {
    category: "Investigation Technology",
    items: ["Database Management Systems", "Evidence Retrieval Tools", "CCTV Systems", "Surveillance Technology", "Report Automation"],
  },
];

const techProjects = [
  {
    title: "Evidence Management System",
    description:
      "Built custom database management tools to streamline evidence sorting and retrieval at Xpera. Automated workflows that previously required manual processing, significantly improving operational efficiency and turnaround times across the case portfolio.",
    tags: ["Database", "Automation", "Python", "SQL"],
  },
  {
    title: "Personal Portfolio & Resume Site",
    description:
      "Designed and developed this portfolio from scratch using Next.js, React, TypeScript, and Tailwind CSS with a Neon PostgreSQL database backend. Features server-side rendering, scroll-triggered animations, responsive design, contact form API, and a dark sophisticated UI.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Neon"],
  },
  {
    title: "Client Web Development",
    description:
      "Through my web development company, I build websites and web applications for clients — handling everything from design to deployment. Full-stack work spanning responsive frontends, backend APIs, database architecture, and production hosting.",
    tags: ["Full-Stack", "Client Work", "React", "Node.js", "Business Owner"],
  },
];

export default function TechnicalPage() {
  return (
    <Section>
      <PageHeader
        title="Technical Background"
        subtitle="I don't just use technology — I build it. Software engineering meets real-world problem solving."
      />

      {/* Intro */}
      <ScrollReveal>
        <div className="mb-12 max-w-prose">
          <p className="leading-relaxed text-muted">
            Alongside my investigation career, I own a web development company
            and build websites and applications for clients. I got into coding
            because I genuinely enjoy building things, and it&apos;s made me a
            more effective investigator — I&apos;ve built custom tools for
            evidence management and case processing that made a real difference
            in how my team works.
          </p>
        </div>
      </ScrollReveal>

      {/* Tech Skills Grid */}
      <div className="mb-16">
        <ScrollReveal>
          <h2 className="mb-8 text-2xl font-bold tracking-tight">
            <span className="gradient-text-subtle">Technical Skills</span>
          </h2>
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {techSkills.map((group, i) => (
            <ScrollReveal key={group.category} delay={i * 100}>
              <div className="rounded-xl border border-border bg-surface p-5 card-hover gold-border-hover">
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
      </div>

      {/* Technical Projects */}
      <ScrollReveal>
        <h2 className="mb-8 text-2xl font-bold tracking-tight">
          <span className="gradient-text-subtle">Technical Projects</span>
        </h2>
      </ScrollReveal>
      <div className="space-y-6">
        {techProjects.map((project, i) => (
          <ScrollReveal key={project.title} delay={i * 100}>
            <div className="group rounded-xl border border-border bg-surface p-6 card-hover gold-border-hover">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* How Tech Meets Investigation */}
      <ScrollReveal>
        <div className="mt-16 rounded-xl border border-accent/20 bg-accent/5 p-8">
          <h2 className="text-xl font-bold gradient-text mb-4">
            Where Technology Meets Investigation
          </h2>
          <p className="leading-relaxed text-muted">
            I&apos;ve built custom database systems that cut evidence retrieval
            time significantly and automated workflows that used to require hours
            of manual processing. Running a web development company alongside my
            investigation work has given me a perspective that most people in this
            field don&apos;t have. As the industry continues to go digital,
            understanding both the field work and the technology behind it is
            becoming more and more valuable.
          </p>
        </div>
      </ScrollReveal>
    </Section>
  );
}
