import type { ReactNode } from "react";

import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  children?: ReactNode;
}

/** Einleitender Kopfbereich einer Unterseite. */
export function PageHeader({ eyebrow, title, lead, breadcrumbs, children }: PageHeaderProps) {
  return (
    <Container as="header" className="pt-12 pb-16 md:pt-16 md:pb-20">
      {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
      <div className="max-w-3xl motion-safe:animate-rise">
        {eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
        <h1 className="text-5xl leading-[1.05] font-medium tracking-tight md:text-7xl">{title}</h1>
        {lead ? <div className="mt-6 text-xl leading-relaxed text-ink-soft md:text-[1.35rem]">{lead}</div> : null}
        {children}
      </div>
    </Container>
  );
}
