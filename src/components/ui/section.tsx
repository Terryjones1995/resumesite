import { cn } from "@/lib/utils";

type SectionProps = {
  className?: string;
  children: React.ReactNode;
};

export function Section({ className, children }: SectionProps) {
  return (
    <section className={cn("mx-auto w-full max-w-5xl px-6 py-20", className)}>
      {children}
    </section>
  );
}
