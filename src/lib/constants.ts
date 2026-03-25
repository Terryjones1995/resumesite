export const siteConfig = {
  name: "Taylor Dunning",
  title: "Licensed Private Investigator & Software Engineer",
  description:
    "Licensed Private Investigator, Software Engineer, and business owner with 13+ years of work experience. Specializing in insurance and corporate investigations, AML compliance, and full-stack development. Founder of Belleville's largest adult ball hockey league. Based in Belleville, ON.",
  url: "https://taylordunning.dev",
  location: "Belleville, ON",
  email: "Taylorbradleydunning@hotmail.com",
  phone: "(613) 970-2398",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/projects" },
  { label: "Technical", href: "/technical" },
  { label: "Contact", href: "/contact" },
] as const;

export const socialLinks = [
  { label: "Email", href: "mailto:Taylorbradleydunning@hotmail.com" },
] as const;

export const skills = [
  {
    category: "Investigation",
    items: [
      "Fraud Detection",
      "Surveillance",
      "Evidence Gathering",
      "Background Checks",
      "Forensic Investigation",
      "Financial Investigation",
    ],
  },
  {
    category: "Security & Compliance",
    items: [
      "CCTV Monitoring",
      "Regulatory Compliance",
      "Crisis Intervention",
      "Incident Reporting",
      "Risk Mitigation",
      "Courtroom Testimony",
    ],
  },
  {
    category: "Professional Skills",
    items: [
      "Interview & Interrogation",
      "Strategic Communication",
      "Report Writing",
      "Case Management",
      "Database Management",
      "Investigation Planning",
    ],
  },
  {
    category: "Certifications",
    items: [
      "Private Investigator License",
      "Security License",
      "AGCO License",
      "First Aid CPR Level C + AED",
      "WHMIS Certificate",
      "OACP Certification",
      "CPI Training",
      "TCI Training",
      "Cultural Training",
    ],
  },
] as const;
