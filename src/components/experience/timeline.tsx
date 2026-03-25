import { TimelineItem, type ExperienceEntry } from "./timeline-item";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const experienceData: ExperienceEntry[] = [
  {
    company: "Shorelines Casino",
    role: "Dual Surveillance Supervisor",
    location: "Belleville, ON",
    startDate: "Feb 2023",
    endDate: null,
    current: true,
    description:
      "Subject matter expert in Anti-Money Laundering (AML) compliance, gaming policy, and full-spectrum casino operations. Monitor CCTV systems for regulatory compliance and suspicious activity, coordinate with security teams on response strategies, and help maintain a secure, compliant gaming environment. Recognized with both the Performer Award and Headliner Award for consistently going above and beyond.",
    techUsed: ["AML Compliance", "Gaming Policy", "CCTV Monitoring", "Incident Reporting", "Regulatory Compliance", "Performer Award", "Headliner Award"],
  },
  {
    company: "Xpera Risk Mitigation & Investigation",
    role: "Private Investigator",
    location: "Belleville, ON",
    startDate: "Aug 2018",
    endDate: null,
    current: true,
    description:
      "7+ years leading insurance and corporate investigations — fraud detection, claim verifications, compliance audits, and advanced surveillance. Gather high-quality video evidence and produce detailed reports that hold up in court. Built custom database tools using my programming skills to streamline evidence sorting and retrieval, significantly improving case turnaround times and operational efficiency across the team.",
    techUsed: ["Fraud Detection", "Surveillance", "Evidence Gathering", "Database Management", "Custom Tooling"],
  },
  {
    company: "Axisis Integrated Support",
    role: "Case Manager",
    location: "Belleville, ON",
    startDate: "Jan 2022",
    endDate: "Dec 2022",
    current: false,
    description:
      "Developed and implemented support plans for clients with dual diagnoses, ensuring tailored interventions and continuous progress monitoring. Worked closely with community support groups to coordinate services and enhance client support frameworks.",
    techUsed: ["Case Management", "Support Planning", "Community Coordination"],
  },
  {
    company: "Connor Homes",
    role: "Child and Youth Worker — Team Leader",
    location: "Campbellford, ON",
    startDate: "Jun 2016",
    endDate: "Jun 2022",
    current: false,
    description:
      "Led a team for over 6 years in a residential group home, providing emotional and behavioral support to youth with complex needs including Indigenous youth, ODD, ADHD, FASD, and other diverse populations. Developed and implemented individualized therapeutic interventions to promote mental and emotional well-being. Applied crisis intervention techniques to manage and resolve high-stress situations, ensuring safety and continuity of care across all demographics. Awarded Employee of the Month for exceptional dedication and performance.",
    techUsed: ["Crisis Intervention", "Team Leadership", "Therapeutic Support", "Indigenous Youth", "ODD/ADHD/FASD", "Employee of the Month"],
  },
];

export function Timeline() {
  return (
    <div className="relative space-y-0">
      {/* Gold gradient timeline line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-accent via-accent/40 to-accent/10" />

      {experienceData.map((exp, i) => (
        <ScrollReveal key={i} delay={i * 100}>
          <TimelineItem experience={exp} />
        </ScrollReveal>
      ))}
    </div>
  );
}
