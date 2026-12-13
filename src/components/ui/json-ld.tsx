/**
 * Gibt strukturierte Daten (schema.org) als JSON-LD aus.
 * `<` wird maskiert, um das Einschleusen von HTML zu verhindern.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
