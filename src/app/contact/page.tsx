import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/constants";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Taylor Dunning. Based in Belleville, Ontario. Open to opportunities in investigation, software development, compliance, and more.",
};

export default function ContactPage() {
  return (
    <Section>
      <PageHeader
        title="Get In Touch"
        subtitle="Whether it's an opportunity, a project, or just a conversation — I'd love to hear from you."
      />
      <div className="grid gap-8 md:gap-12 md:grid-cols-[1fr_280px]">
        <ScrollReveal>
          <ContactForm />
        </ScrollReveal>
        <ScrollReveal animation="fade-right" delay={200}>
          <div className="space-y-6 text-sm">
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-3 font-semibold text-accent">Contact Details</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span className="text-muted">{siteConfig.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
                  <span className="text-muted">{siteConfig.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <a href={`mailto:${siteConfig.email}`} className="text-accent hover:text-accent-hover transition-colors">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-2 font-semibold text-accent">Availability</h3>
              <p className="text-muted">
                Open to opportunities in investigation, software development, compliance, and roles where technology meets real-world problem solving.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
