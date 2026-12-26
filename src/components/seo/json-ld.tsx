type JsonLdValue = Record<string, unknown> | readonly Record<string, unknown>[];

interface JsonLdProps {
  data: JsonLdValue;
}

/**
 * Safely serializes JSON-LD structured data by escaping `<` characters
 * to prevent closing-tag injection inside `<script type="application/ld+json">`.
 */
export function JsonLd({ data }: JsonLdProps) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialized }} />;
}
