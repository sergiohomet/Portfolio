export type LocalizedText = string | Record<string, string>;

/** Picks the text for the current locale, falling back to English. */
export function localize(value: LocalizedText, locale: string): string {
  if (typeof value === "string") return value;
  return value[locale] ?? value.en ?? "";
}
