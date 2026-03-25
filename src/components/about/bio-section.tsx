import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function BioSection() {
  return (
    <div className="max-w-none">
      <div className="grid gap-8 md:gap-12 md:grid-cols-[2fr_1fr] md:items-start">
        <ScrollReveal>
          <div className="space-y-4 leading-relaxed text-muted">
            <p className="text-foreground text-lg font-medium italic border-l-2 border-accent/40 pl-4">
              &ldquo;I&apos;ve been working since I was 17. At 30, I&apos;m
              still just as motivated to learn and grow as day one.&rdquo;
            </p>
            <p>
              In my younger years, I knew I wanted to do something meaningful
              with my life — something that challenged me. When I discovered
              the Protection, Security &amp; Investigations program at Loyalist
              College, I didn&apos;t hesitate. I went back to school, and it
              was the best decision I ever made. That diploma didn&apos;t just
              give me a career — it gave me direction.
            </p>
            <p>
              My first real test came at Connor Homes, where I spent over six
              years as a Child and Youth Worker and Team Leader in a residential
              group home. I worked with youth facing serious challenges —
              Indigenous youth, kids with ODD, ADHD, FASD, and everything in
              between. That environment taught me crisis intervention,
              patience, adaptability, and how to stay calm when things get
              difficult. It&apos;s where I earned Employee of the Month, and
              more importantly, where I learned what it means to show up for
              people who need you.
            </p>
            <p>
              From there, I moved into private investigation with Xpera Risk
              Mitigation &amp; Investigation, where I&apos;ve spent 7+ years
              leading insurance and corporate investigations — fraud detection,
              claim verifications, surveillance, and compliance audits.
              I also serve as a Dual Surveillance Supervisor at Shorelines
              Casino, where I&apos;m a subject matter expert in Anti-Money
              Laundering (AML) compliance, gaming policy, and casino
              operations. I&apos;ve been fortunate to be recognized there
              with both the Performer Award and Headliner Award.
            </p>
            <p>
              On top of my investigation career, I own a web development
              company where I build websites and applications for clients.
              I taught myself to code because I genuinely enjoy building
              things, and I&apos;ve been able to apply those skills in my
              investigation work — creating custom evidence management tools
              that helped my team process cases more efficiently.
            </p>
            <p>
              Outside of work, I volunteer 7 hours a week to run Quinte
              Ball Hockey — an adult social league I started from scratch
              that&apos;s grown to over 300 lifetime players, making it the
              biggest in Belleville. I&apos;m also a gym enthusiast and love
              sports, coding, expanding my knowledge, and following politics.
              I&apos;m always working on becoming a better version of myself
              — there&apos;s always more to learn.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal animation="fade-right" delay={200}>
          <div className="flex items-start justify-center">
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-accent/5 blur-xl" />
              <div className="relative h-56 w-56 overflow-hidden rounded-2xl border border-accent/20 sm:h-72 sm:w-full">
                <Image
                  src="/images/taylor.png"
                  alt="Taylor Dunning"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
