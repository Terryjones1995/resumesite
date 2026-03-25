import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/constants";
import { NavLinks } from "./nav-links";
import { MobileNav } from "./mobile-nav";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="text-lg font-bold tracking-tight gradient-text">
          {siteConfig.name}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <NavLinks links={navLinks} />
        </div>

        <MobileNav />
      </nav>
    </header>
  );
}
