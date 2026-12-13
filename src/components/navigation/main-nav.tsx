import type { NavigationItem } from "@/lib/site";

import { NavLink } from "./nav-link";

/** Hauptnavigation für größere Bildschirme. */
export function MainNav({ items, label }: { items: NavigationItem[]; label: string }) {
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-5 xl:gap-8">
        {items.map((item) => (
          <li key={item.href}>
            <NavLink
              href={item.href}
              className="link-quiet py-1 text-[0.95rem] whitespace-nowrap text-ink-soft transition-colors hover:text-ink"
              activeClassName="text-ink"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
