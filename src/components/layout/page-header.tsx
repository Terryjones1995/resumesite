import { ScrollReveal } from "@/components/ui/scroll-reveal";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <ScrollReveal>
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="gradient-text">{title}</span>
        </h1>
        {subtitle && (
          <p className="mt-3 text-lg text-muted">{subtitle}</p>
        )}
        <div className="mt-4 h-1 w-20 rounded-full gradient-bg" />
      </div>
    </ScrollReveal>
  );
}
