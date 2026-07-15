export function localizedField<T extends Record<string, unknown>>(
  row: T,
  field: string,
  locale: string,
): string {
  if (locale === "en") {
    const enValue = row[`${field}_en`];
    if (typeof enValue === "string" && enValue.trim().length > 0) {
      return enValue;
    }
  }
  return (row[field] as string) ?? "";
}

export function formatDate(dateString: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export function formatDateTime(dateString: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}
