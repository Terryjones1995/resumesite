import Image from "next/image";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";
import { Typewriter } from "@/components/ui/typewriter";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function Hero() {
  return (
    <section className="relative overflow-hidden hero-grid">
      {/* Radial glow */}
      <div className="hero-radial absolute inset-0" />

      {/* Floating particles */}
      <div className="particle particle-1 top-[20%] left-[10%] h-2 w-2" />
      <div className="particle particle-2 top-[30%] right-[15%] h-3 w-3" />
      <div className="particle particle-3 top-[60%] left-[25%] h-1.5 w-1.5" />
      <div className="particle particle-1 top-[15%] right-[30%] h-1 w-1" />
      <div className="particle particle-2 bottom-[20%] left-[60%] h-2.5 w-2.5" />
      <div className="particle particle-3 top-[45%] left-[75%] h-1.5 w-1.5" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-5xl flex-col justify-center px-4 py-12 sm:px-6 sm:py-24 lg:flex-row lg:items-center lg:gap-16">
        {/* Left: Text content */}
        <div className="flex-1">
          {/* Status badge */}
          <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-accent">Available for Opportunities</span>
          </div>

          <h1 className="animate-fade-in-up delay-100 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="gradient-text">{siteConfig.name}</span>
          </h1>

          <div className="animate-fade-in-up delay-200 mt-4 text-lg text-muted sm:text-xl md:text-2xl min-h-[2rem]">
            <Typewriter text="Licensed Private Investigator & Software Engineer" speed={40} delay={800} />
          </div>

          <p className="animate-fade-in-up delay-300 mt-6 max-w-xl text-base leading-relaxed text-muted">
            At 30 years old, I&apos;ve been working since I was 17 — building
            a career across private investigation, casino surveillance, web
            development, and community leadership. I run a web development
            company, lead Belleville&apos;s largest adult ball hockey league,
            and I&apos;m always looking for the next thing to learn. I care
            about doing good work and growing every day.
          </p>

          {/* Contact Info */}
          <div className="animate-fade-in-up delay-400 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted">
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              Belleville, Ontario
            </span>
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
              {siteConfig.phone}
            </span>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
              <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              {siteConfig.email}
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up delay-500 mt-8 grid grid-cols-2 gap-4 sm:flex sm:gap-8">
            {[
              { value: 13, suffix: "+", label: "Years Working" },
              { value: 10, suffix: "+", label: "Awards & Recognitions" },
              { value: 300, suffix: "+", label: "Community Built" },
              { value: 100, suffix: "%", label: "Licensed & Bondable" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="text-2xl font-bold gradient-text sm:text-3xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={1500} />
                </p>
                <p className="text-xs text-muted mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="animate-fade-in-up delay-600 mt-10 flex flex-wrap gap-3">
            <Button href="/experience" size="lg">
              View My Experience
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Get In Touch
            </Button>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-transparent px-5 py-2.5 text-sm font-medium text-accent transition-all duration-300 hover:bg-accent/10 hover:border-accent/50"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download Resume
            </a>
          </div>
        </div>

        {/* Right: Photo */}
        <div className="animate-fade-in delay-300 mt-12 flex justify-center lg:mt-0">
          <div className="relative">
            {/* Glow behind photo */}
            <div className="absolute -inset-4 rounded-full bg-accent/10 blur-2xl" />
            <div className="relative h-64 w-64 overflow-hidden rounded-2xl border-2 border-accent/30 glow-gold-sm sm:h-80 sm:w-80">
              <Image
                src="/images/taylor.png"
                alt="Taylor Dunning"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
            {/* Decorative corner accents */}
            <div className="absolute -top-2 -right-2 h-6 w-6 border-t-2 border-r-2 border-accent/50 rounded-tr-lg" />
            <div className="absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 border-accent/50 rounded-bl-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
