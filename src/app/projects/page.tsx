import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services offered by Taylor Dunning: insurance and corporate investigations, surveillance operations, AML compliance, background checks, case management, and crisis intervention.",
};

const services = [
  {
    title: "Insurance & Corporate Investigations",
    slug: "insurance-corporate-investigations",
    description:
      "Comprehensive fraud detection, claim verifications, and compliance audits for insurance and corporate clients.",
    tags: ["Fraud Detection", "Compliance Audits", "Claim Verification"],
  },
  {
    title: "Surveillance Operations",
    slug: "surveillance-operations",
    description:
      "Advanced surveillance techniques utilizing cutting-edge technology to gather high-quality video evidence and detailed reports.",
    tags: ["Video Evidence", "Covert Surveillance", "Detailed Reporting"],
  },
  {
    title: "Security & Risk Management",
    slug: "security-risk-management",
    description:
      "CCTV monitoring, regulatory compliance oversight, and coordinated security response strategies for commercial facilities.",
    tags: ["CCTV", "Risk Mitigation", "Incident Response"],
  },
  {
    title: "Background Checks & Due Diligence",
    slug: "background-checks",
    description:
      "Thorough background investigations and due diligence research for employment, legal, and personal matters.",
    tags: ["Background Checks", "Due Diligence", "Research"],
  },
  {
    title: "Case Management & Reporting",
    slug: "case-management",
    description:
      "End-to-end case management with comprehensive documentation, evidence organization, and court-ready reporting.",
    tags: ["Case Management", "Report Writing", "Courtroom Testimony"],
  },
  {
    title: "Crisis Intervention & Support",
    slug: "crisis-intervention",
    description:
      "Certified crisis intervention and de-escalation support, drawing on years of frontline experience in high-stress environments.",
    tags: ["Crisis Intervention", "De-escalation", "Safety Planning"],
  },
];

export default function ServicesPage() {
  return (
    <Section>
      <PageHeader
        title="Services & Expertise"
        subtitle="Seven years of proven results across investigation, compliance, and security operations."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Link key={service.slug} href={`/projects/${service.slug}`}>
            <Card className="h-full">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
