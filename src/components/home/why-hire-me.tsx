import { Section } from "@/components/ui/section";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const highlights = [
  {
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Recognized Across Every Role",
    description:
      "10+ awards and recognitions throughout my career, including the Performer Award and Headliner Award at Shorelines Casino and Employee of the Month at Connor Homes. I take pride in my work and it shows in the feedback I receive.",
  },
  {
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
      </svg>
    ),
    title: "Dual Expertise, Double the Value",
    description:
      "I work as a Licensed Private Investigator and Casino Surveillance Supervisor simultaneously, while running a web development company and directing a 300-player sports league. Staying busy keeps me sharp, and I genuinely enjoy wearing multiple hats.",
  },
  {
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Builder by Nature",
    description:
      "I enjoy building things — from custom evidence management systems to full-stack web applications. Learning to code has made me a more effective investigator, and I'm always looking for ways technology can improve how work gets done.",
  },
  {
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
      </svg>
    ),
    title: "Always Growing",
    description:
      "College diploma, PI license, Security license, AGCO, First Aid/CPR, WHMIS, OACP Certification, CPI, TCI, Cultural Training — I've worked hard for every credential I have. I'm the kind of person who's always taking on the next course, the next skill, the next challenge. Growth is what motivates me.",
  },
];

export function WhyHireMe() {
  return (
    <Section className="border-t border-border/30">
      <ScrollReveal>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="gradient-text">Why Hire Me</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            A few things that set me apart.
          </p>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full gradient-bg" />
        </div>
      </ScrollReveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {highlights.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 100}>
            <div className="group rounded-xl border border-border bg-surface p-6 card-hover gold-border-hover h-full">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-all duration-300 group-hover:glow-gold-sm">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
