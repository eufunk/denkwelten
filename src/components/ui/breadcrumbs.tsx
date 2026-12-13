import Link from "next/link";

import { getDictionary } from "@/i18n/server";

export interface BreadcrumbItem {
  name: string;
  /** Sprachpräfixierter Pfad. */
  path: string;
}

/** Brotkrumennavigation. Das letzte Element ist die aktuelle Seite. */
export async function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const dict = await getDictionary();
  return (
    <nav aria-label={dict.ui.breadcrumbs} className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {isLast ? (
                <span aria-current="page" className="text-ink-soft">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="link-quiet hover:text-ink">
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className="text-line">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
