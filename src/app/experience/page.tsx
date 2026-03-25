import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/layout/page-header";
import { Timeline } from "@/components/experience/timeline";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "13+ years of professional experience across private investigation, casino surveillance, youth work, case management, and community leadership. View Taylor Dunning's full career timeline.",
};

export default function ExperiencePage() {
  return (
    <Section>
      <PageHeader
        title="Experience"
        subtitle="From youth work to private investigation, casino surveillance, and software engineering — built from the ground up."
      />
      <Timeline />

      {/* Community Service */}
      <ScrollReveal>
        <div className="mt-20">
          <h2 className="mb-8 text-2xl font-bold tracking-tight">
            <span className="gradient-text-subtle">Community Involvement</span>
          </h2>
          <div className="rounded-xl border border-border bg-surface p-6 card-hover gold-border-hover">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold">Founder & Director</h3>
              <span className="rounded-full gradient-bg px-3 py-0.5 text-xs font-medium text-background">Aug 2024 — Present</span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-accent">
              Quinte Ball Hockey <span className="text-muted font-normal">· Belleville, ON</span>
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Built Belleville&apos;s largest adult ball hockey league from the ground up — now
              with over 300 lifetime players and growing. I volunteer 7 hours per week to
              manage every aspect: league structure, divisions, scheduling, player
              registrations, rule enforcement, coaching, and community engagement. What
              started as an idea became a community where hundreds of people connect,
              compete, and have fun.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge>Founded from Scratch</Badge>
              <Badge>300+ Players</Badge>
              <Badge>League Operations</Badge>
              <Badge>Community Leadership</Badge>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Additional Experience */}
      <ScrollReveal>
        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold tracking-tight">
            <span className="gradient-text-subtle">Additional Experience</span>
          </h2>
          <div className="space-y-4 text-sm text-muted">
            <div className="flex flex-col gap-1 border-b border-border/50 pb-3 sm:flex-row sm:justify-between sm:gap-0">
              <div>
                <span className="font-medium text-foreground">Bylaw Officer</span>
                <span className="ml-2">· Belleville, ON</span>
              </div>
              <span className="shrink-0">2015 (College Placement)</span>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-0">
              <div>
                <span className="font-medium text-foreground">Hospital Security</span>
                <span className="ml-2">· Belleville Hospital, ON</span>
              </div>
              <span className="shrink-0">2016 (College Placement)</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
