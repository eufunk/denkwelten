"use client";

import { useCallback, useId, useState } from "react";

import { useEscapeKey } from "@/hooks/use-escape-key";
import type { NavigationItem } from "@/lib/site";

import { NavLink } from "./nav-link";

/** Ausklappbare Navigation für Smartphone und Tablet. */
export function MobileNav({ items }: { items: NavigationItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);

  useEscapeKey(close, open);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
      >
        <span>{open ? "Schließen" : "Menü"}</span>
        <svg className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          {open ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 5h12M2 11h12" />}
        </svg>
      </button>

      <nav
        id={panelId}
        aria-label="Hauptnavigation"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-[0_24px_48px_-24px_rgb(0_0_0/0.25)]"
      >
        <ul className="mx-auto max-w-6xl divide-y divide-line px-6 py-4 sm:px-8">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                onNavigate={close}
                className="group flex items-baseline justify-between gap-4 py-4"
                activeClassName="text-accent"
              >
                <span className="font-display text-2xl">{item.label}</span>
                {item.description ? <span className="text-right text-sm text-muted">{item.description}</span> : null}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
