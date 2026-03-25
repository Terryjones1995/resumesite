import { ScrollReveal } from "@/components/ui/scroll-reveal";

const traits = [
  {
    label: "Team Player",
    description: "I work best when I'm part of a team. I enjoy collaborating, sharing ideas, and helping the people around me succeed.",
  },
  {
    label: "Reliable",
    description: "If I say I'll do something, it gets done. Consistency matters to me — in my work, my commitments, and my relationships.",
  },
  {
    label: "Motivator",
    description: "I like to bring positive energy wherever I go. Whether it's the workplace, the rink, or a project — I try to keep morale up and people engaged.",
  },
  {
    label: "Adaptable",
    description: "From group homes to casinos to courtrooms — I've worked in a lot of different environments and I'm comfortable adjusting to new challenges.",
  },
  {
    label: "Self-Driven",
    description: "I taught myself to code, started a business, and built a hockey league — not because someone asked me to, but because I enjoy taking initiative and seeing what I can build.",
  },
  {
    label: "Detail-Oriented",
    description: "Investigation work taught me that small details matter. I carry that same attention to detail into every project and every role.",
  },
];

export function Personality() {
  return (
    <div className="mt-16">
      <ScrollReveal>
        <h2 className="text-2xl font-bold tracking-tight">
          <span className="gradient-text-subtle">What It&apos;s Like Working With Me</span>
        </h2>
        <p className="mt-3 text-muted max-w-2xl">
          Skills get you the interview. Character gets you the career. Here&apos;s what
          my coworkers would tell you.
        </p>
      </ScrollReveal>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {traits.map((trait, i) => (
          <ScrollReveal key={trait.label} delay={i * 80}>
            <div className="group rounded-xl border border-border bg-surface p-5 card-hover gold-border-hover h-full">
              <h3 className="font-semibold text-accent">{trait.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {trait.description}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
