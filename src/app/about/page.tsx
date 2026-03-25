import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/layout/page-header";
import { BioSection } from "@/components/about/bio-section";
import { Personality } from "@/components/about/personality";
import { SkillsGrid } from "@/components/about/skills-grid";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Taylor Dunning — Licensed Private Investigator, Software Engineer, and business owner based in Belleville, Ontario. Working since 17, driven by growth and community.",
};

export default function AboutPage() {
  return (
    <Section>
      <PageHeader
        title="About Me"
        subtitle="The story behind the work — and why I never stop."
      />
      <BioSection />
      <Personality />
      <SkillsGrid />
    </Section>
  );
}
