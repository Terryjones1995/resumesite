import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

type ServiceDetail = {
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
};

const services: ServiceDetail[] = [
  {
    title: "Insurance & Corporate Investigations",
    slug: "insurance-corporate-investigations",
    description: "Comprehensive fraud detection, claim verifications, and compliance audits.",
    longDescription:
      "With over 7 years at Xpera Risk Mitigation & Investigation, I've led hundreds of insurance and corporate investigations. My work focuses on identifying fraudulent claims, verifying reported losses, and conducting compliance audits. I combine thorough document analysis, witness interviews, and field investigation to build solid case files. I've also built custom database tools to streamline evidence sorting and retrieval, which has improved turnaround times across the team.",
    highlights: [
      "Fraud detection and insurance claims investigation",
      "Compliance audits for corporate clients",
      "Detailed evidence documentation and chain of custody",
      "Court-ready reports and testimony experience",
      "Custom-built tools for evidence management",
    ],
    tags: ["Fraud Detection", "Compliance", "Claims", "Corporate", "7+ Years"],
  },
  {
    title: "Surveillance Operations",
    slug: "surveillance-operations",
    description: "Advanced surveillance using cutting-edge technology for high-quality evidence.",
    longDescription:
      "Surveillance is one of the core aspects of my investigation work. I use advanced techniques and modern technology to gather high-quality video evidence while maintaining discretion. Whether it's mobile or stationary surveillance, I document subject activity comprehensively and produce detailed reports that hold up in legal proceedings. My surveillance work has been instrumental in resolving complex cases for insurance and corporate clients.",
    highlights: [
      "Covert mobile and stationary surveillance",
      "High-quality video and photographic evidence",
      "Detailed activity logs and timestamped reporting",
      "Multi-day and extended surveillance operations",
      "Evidence that holds up in court",
    ],
    tags: ["Video Evidence", "Covert Ops", "Reporting", "Technology"],
  },
  {
    title: "Security & Risk Management",
    slug: "security-risk-management",
    description: "Casino surveillance, AML compliance, and security response coordination.",
    longDescription:
      "As a Dual Surveillance Supervisor at Shorelines Casino, I oversee CCTV monitoring systems and serve as a subject matter expert in Anti-Money Laundering (AML) compliance, gaming policy, and casino operations. I work closely with security teams to develop response strategies, provide detailed incident reports, and maintain a compliant gaming environment. I've been recognized with both the Performer Award and Headliner Award in this role.",
    highlights: [
      "Subject matter expert in AML compliance and gaming policy",
      "Real-time CCTV monitoring and threat detection",
      "AGCO regulatory compliance oversight",
      "Security team coordination and response planning",
      "Performer Award and Headliner Award recipient",
    ],
    tags: ["AML", "CCTV", "Gaming Policy", "AGCO", "Casino Operations"],
  },
  {
    title: "Background Checks & Due Diligence",
    slug: "background-checks",
    description: "Thorough background investigations for employment, legal, and personal matters.",
    longDescription:
      "I conduct comprehensive background investigations and due diligence research using databases, public records, and investigative techniques. Whether it's employment screening, legal proceedings, or personal matters, I deliver accurate and timely findings while maintaining full confidentiality. My database management skills allow me to process and cross-reference information efficiently.",
    highlights: [
      "Employment and pre-hire screening",
      "Criminal and civil record searches",
      "Asset and financial background research",
      "Confidential handling of sensitive information",
      "Efficient database cross-referencing",
    ],
    tags: ["Background Checks", "Due Diligence", "Research", "Screening"],
  },
  {
    title: "Case Management & Reporting",
    slug: "case-management",
    description: "End-to-end case management with court-ready documentation.",
    longDescription:
      "I manage cases from initial intake to final reporting with a structured, detail-oriented approach. I maintain organized evidence files, produce comprehensive written reports, and have experience providing courtroom testimony. My programming skills have allowed me to build custom tools that improve evidence sorting, retrieval, and reporting — making the whole process more efficient for the team.",
    highlights: [
      "Structured case intake and progress tracking",
      "Evidence organization and database management",
      "Comprehensive reports for legal proceedings",
      "Courtroom testimony experience",
      "Custom-built tools for case processing",
    ],
    tags: ["Case Management", "Report Writing", "Courtroom Testimony", "Database"],
  },
  {
    title: "Crisis Intervention & Support",
    slug: "crisis-intervention",
    description: "Certified crisis intervention drawing on 6+ years of frontline experience.",
    longDescription:
      "I spent over six years at Connor Homes as a Child and Youth Worker and Team Leader, working with youth facing complex challenges — Indigenous youth, kids with ODD, ADHD, FASD, and more. That experience, combined with CPI and TCI certifications, gave me deep skills in de-escalation, crisis management, and maintaining safety under pressure. These skills carry directly into my investigation and security work, where staying calm and communicating clearly can make all the difference.",
    highlights: [
      "CPI (Crisis Prevention Intervention) certified",
      "TCI (Therapeutic Crisis Intervention) certified",
      "6+ years of frontline experience in residential care",
      "De-escalation in high-stress environments",
      "Experience with diverse populations and complex needs",
    ],
    tags: ["CPI", "TCI", "Crisis Intervention", "De-escalation", "6+ Years"],
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return { title: service.title };
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  return (
    <Section>
      <ScrollReveal>
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to Services
        </Link>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl gradient-text">{service.title}</h1>
        <p className="mt-3 text-lg text-muted">{service.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </ScrollReveal>

      <div className="mt-12 max-w-prose">
        <ScrollReveal>
          <p className="leading-relaxed text-muted">{service.longDescription}</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="mt-10 mb-4 text-2xl font-bold tracking-tight">
            <span className="gradient-text-subtle">Key Capabilities</span>
          </h2>
          <ul className="space-y-3">
            {service.highlights.map((item, i) => (
              <li key={item} className="flex items-start gap-3 text-muted">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent/80" />
                {item}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="mt-12 rounded-xl border border-accent/20 bg-accent/5 p-6">
            <p className="text-sm leading-relaxed text-muted">
              Interested in learning more about how I can help? Feel free to{" "}
              <Link href="/contact" className="text-accent hover:text-accent-hover font-medium transition-colors">
                get in touch
              </Link>
              {" "}— I&apos;m always happy to discuss how my experience can add value.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
