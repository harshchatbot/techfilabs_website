interface SchemaProps {
  id?: string;
  data: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * JSON-LD structured data. Rendered as a plain script tag in the server HTML
 * (not next/script), so search and AI crawlers that don't run JavaScript can read it.
 */
export default function Schema({ id = "jsonld-schema", data }: SchemaProps) {
  if (!data) return null;
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
