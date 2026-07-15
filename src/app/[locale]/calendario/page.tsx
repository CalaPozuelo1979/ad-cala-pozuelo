import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import MatchRow from "@/components/MatchRow";
import { getUpcomingMatches } from "@/lib/supabase/queries";

export default async function CalendarioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, matches] = await Promise.all([getTranslations("matches"), getUpcomingMatches()]);

  return (
    <div>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        {matches.length === 0 ? (
          <EmptyState message={t("empty")} />
        ) : (
          <div className="flex flex-col gap-3">
            {matches.map((match) => (
              <MatchRow key={match.id} match={match} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
