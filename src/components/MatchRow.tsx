import { useTranslations } from "next-intl";
import { formatDateTime } from "@/lib/i18n-utils";
import type { Match } from "@/lib/supabase/types";

export default function MatchRow({ match, locale }: { match: Match; locale: string }) {
  const t = useTranslations("matches");
  const played = match.status === "jugado";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-neutral-500">
          {formatDateTime(match.match_date, locale)}
          {match.competition ? ` · ${match.competition}` : ""}
        </p>
        <p className="mt-1 font-semibold text-club-navy">
          A.D. Cala Pozuelo {t("vs")} {match.opponent}
        </p>
        <p className="text-sm text-neutral-500">
          {match.home_away === "local" ? t("home") : match.home_away === "visitante" ? t("away") : ""}
          {match.location ? ` · ${match.location}` : ""}
          {match.status === "aplazado" ? ` · ${t("postponed")}` : ""}
        </p>
      </div>

      {played && match.our_score != null && match.opponent_score != null && (
        <div className="flex items-center justify-center rounded-lg bg-club-navy px-4 py-2 text-lg font-bold text-white sm:text-xl">
          {match.our_score} – {match.opponent_score}
        </div>
      )}
    </div>
  );
}
