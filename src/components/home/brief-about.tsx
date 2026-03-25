import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function BriefAbout() {
  return (
    <Section className="border-t border-border/30">
      <div className="grid gap-8 md:gap-12 md:grid-cols-2 md:items-center">
        <ScrollReveal animation="fade-left">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              <span className="gradient-text-subtle">About Me</span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Going back to school was the best decision I ever made. It
              launched a career that now spans private investigation, casino
              surveillance, software engineering, and community leadership.
              I&apos;ve been working since I was 17 and at 30, I&apos;m still
              just as hungry to learn. Whether it&apos;s building a hockey league
              or writing code, I put my all into everything I take on.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
            >
              Learn more about me
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </ScrollReveal>
        <ScrollReveal animation="fade-right" delay={200}>
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-accent/5 blur-xl" />
              <div className="relative h-56 w-56 overflow-hidden rounded-2xl border border-accent/20 sm:h-72 sm:w-72">
                <Image
                  src="/images/taylor.png"
                  alt="Taylor Dunning"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
