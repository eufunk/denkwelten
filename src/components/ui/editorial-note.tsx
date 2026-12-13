import { getDictionary } from "@/i18n/server";
import type { EditorialInfo } from "@/types";

/**
 * Kennzeichnet redaktionell formulierte Beispieltexte und noch nicht
 * geprüfte Übersetzungen. Ohne Kennzeichnung wird nichts angezeigt.
 */
export async function EditorialNote({ editorial }: { editorial: EditorialInfo }) {
  if (!editorial.isSample && !editorial.unreviewedTranslation) return null;
  const { editorial: t } = await getDictionary();

  return (
    <aside className="border-l-2 border-gold py-1 pl-4 text-sm leading-relaxed text-muted" aria-label={t.label}>
      <span className="font-semibold text-ink-soft">{t.label}: </span>
      {editorial.isSample ? (editorial.note ?? t.defaultNote) : null}
      {editorial.unreviewedTranslation ? ` ${t.unreviewedTranslation}` : null}
    </aside>
  );
}
