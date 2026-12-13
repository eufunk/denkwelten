import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface TagProps {
  children: ReactNode;
  href?: string;
  className?: string;
}

const base =
  "inline-flex items-center rounded-full border border-line px-3 py-1 text-xs tracking-wide text-ink-soft";

/** Kleines Etikett für Kategorien und Schlagwörter. Mit `href` wird es zum Link. */
export function Tag({ children, href, className }: TagProps) {
  if (href) {
    return (
      <Link
        href={href}
        className={cn(base, "transition-colors hover:border-accent hover:text-accent", className)}
      >
        {children}
      </Link>
    );
  }
  return <span className={cn(base, className)}>{children}</span>;
}
