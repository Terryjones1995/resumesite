"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  links: ReadonlyArray<{ label: string; href: string }>;
  onClick?: () => void;
  className?: string;
};

export function NavLinks({ links, onClick, className }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClick}
            className={cn(
              "text-sm transition-colors duration-300",
              isActive
                ? "font-medium text-accent"
                : "text-muted hover:text-accent",
              className
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
