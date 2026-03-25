"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export default function ProjectError({ reset }: { reset: () => void }) {
  return (
    <Section className="flex min-h-[40vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="mt-2 text-muted">Could not load this project.</p>
      <div className="mt-6">
        <Button onClick={reset}>Try Again</Button>
      </div>
    </Section>
  );
}
