import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const icons = [
  <svg key="search" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  <svg key="eye" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>,
  <svg key="shield" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>,
];

const services = [
  {
    title: "Insurance & Corporate Investigations",
    slug: "insurance-corporate-investigations",
    description: "Comprehensive fraud detection, claim verifications, and compliance audits for insurance and corporate clients.",
    tags: ["Fraud Detection", "Compliance", "Claims"],
  },
  {
    title: "Surveillance Operations",
    slug: "surveillance-operations",
    description: "Advanced surveillance techniques utilizing cutting-edge technology to gather high-quality video evidence and detailed reports.",
    tags: ["Video Evidence", "Covert Ops", "Reporting"],
  },
  {
    title: "Security & Risk Management",
    slug: "security-risk-management",
    description: "CCTV monitoring, regulatory compliance oversight, and coordinated security response strategies for facilities.",
    tags: ["CCTV", "Risk Mitigation", "Incident Response"],
  },
];

export function FeaturedProjects() {
  return (
    <Section className="border-t border-border/30">
      <ScrollReveal>
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-3xl font-bold tracking-tight">
            <span className="gradient-text-subtle">Areas of Expertise</span>
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            View all &rarr;
          </Link>
        </div>
      </ScrollReveal>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <ScrollReveal key={service.slug} delay={i * 100}>
            <Link href={`/projects/${service.slug}`}>
              <Card className="h-full group">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent transition-all duration-300 group-hover:glow-gold-sm">
                  {icons[i]}
                </div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </Card>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
