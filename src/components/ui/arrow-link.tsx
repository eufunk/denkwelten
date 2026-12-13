import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/** Textlink mit Pfeil – für „Alle anzeigen“ und Weiterführungen. */
export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent",
        className,
      )}
    >
      <span className="link-quiet">{children}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
