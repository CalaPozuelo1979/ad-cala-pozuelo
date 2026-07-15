import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import MatchRow from "@/components/MatchRow";
import StandingsTable from "@/components/StandingsTable";
import { getPlayedMatches, getStandings } from "@/lib/supabase/queries";

export default async function ResultadosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, matches, standings] = await Promise.all([
    getTranslations("results"),
    getPlayedMatches(),
    getStandings(),
  ]);

  return (
    <div>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-8">
        {matches.length === 0 ? (
          <EmptyState message={t("emptyMatches")} />
        ) : (
          <div className="flex flex-col gap-3">
            {matches.map((match) => (
              <MatchRow key={match.id} match={match} locale={locale} />
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-xl font-semibold text-white">{t("standingsTitle")}</h2>
        {standings.length === 0 ? (
          <EmptyState message={t("emptyStandings")} />
        ) : (
          <StandingsTable standings={standings} />
        )}
      </div>
    </div>
  );
}
