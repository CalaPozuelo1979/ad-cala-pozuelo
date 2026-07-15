import { useTranslations } from "next-intl";
import type { Standing } from "@/lib/supabase/types";

export default function StandingsTable({ standings }: { standings: Standing[] }) {
  const t = useTranslations("results.columns");

  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-200 text-xs uppercase tracking-wide text-neutral-500">
            <th className="px-4 py-3 font-semibold">#</th>
            <th className="px-4 py-3 font-semibold">{t("team")}</th>
            <th className="px-3 py-3 text-center font-semibold">{t("played")}</th>
            <th className="px-3 py-3 text-center font-semibold">{t("won")}</th>
            <th className="px-3 py-3 text-center font-semibold">{t("drawn")}</th>
            <th className="px-3 py-3 text-center font-semibold">{t("lost")}</th>
            <th className="px-3 py-3 text-center font-semibold">{t("goalsFor")}</th>
            <th className="px-3 py-3 text-center font-semibold">{t("goalsAgainst")}</th>
            <th className="px-4 py-3 text-center font-semibold">{t("points")}</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((row) => (
            <tr
              key={row.id}
              className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50"
            >
              <td className="px-4 py-3 text-neutral-500">{row.position ?? "—"}</td>
              <td className="px-4 py-3 font-medium text-club-navy">{row.team_name}</td>
              <td className="px-3 py-3 text-center">{row.played}</td>
              <td className="px-3 py-3 text-center">{row.won}</td>
              <td className="px-3 py-3 text-center">{row.drawn}</td>
              <td className="px-3 py-3 text-center">{row.lost}</td>
              <td className="px-3 py-3 text-center">{row.goals_for}</td>
              <td className="px-3 py-3 text-center">{row.goals_against}</td>
              <td className="px-4 py-3 text-center font-bold text-club-navy">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
