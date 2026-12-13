import type { EditorialInfo } from "@/types";

/**
 * Kennzeichnet redaktionell formulierte Beispieltexte.
 * Wird nur angezeigt, wenn der Inhalt als Beispiel markiert ist.
 */
export function EditorialNote({ editorial }: { editorial: EditorialInfo }) {
  if (!editorial.isSample) return null;
  return (
    <aside className="border-l-2 border-gold py-1 pl-4 text-sm leading-relaxed text-muted" aria-label="Redaktioneller Hinweis">
      <span className="font-semibold text-ink-soft">Redaktioneller Hinweis: </span>
      {editorial.note ?? "Dieser Text wurde redaktionell formuliert und dient als Beispielinhalt."}
    </aside>
  );
}
