import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-8xl font-bold gradient-text">404</h1>
      <p className="mt-4 text-xl font-medium text-foreground">
        Looks like this page went undercover.
      </p>
      <p className="mt-2 text-muted">
        The page you&apos;re looking for doesn&apos;t exist — or it&apos;s been moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Button href="/">Back to Home</Button>
        <Button href="/contact" variant="secondary">Contact Me</Button>
      </div>
    </Section>
  );
}
