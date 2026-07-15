const POSITION_LABELS: Record<string, { es: string; en: string }> = {
  Portero: { es: "Portero", en: "Goalkeeper" },
  Defensa: { es: "Defensa", en: "Defender" },
  Centrocampista: { es: "Centrocampista", en: "Midfielder" },
  Delantero: { es: "Delantero", en: "Forward" },
};

export function positionLabel(position: string | null, locale: string): string {
  if (!position) return "";
  const entry = POSITION_LABELS[position];
  if (!entry) return position;
  return locale === "en" ? entry.en : entry.es;
}
