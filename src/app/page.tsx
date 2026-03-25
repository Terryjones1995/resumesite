import { Hero } from "@/components/home/hero";
import { WhyHireMe } from "@/components/home/why-hire-me";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { BriefAbout } from "@/components/home/brief-about";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyHireMe />
      <FeaturedProjects />
      <BriefAbout />
    </>
  );
}
