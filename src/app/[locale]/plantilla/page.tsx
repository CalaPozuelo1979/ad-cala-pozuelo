import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import PlayerCard from "@/components/PlayerCard";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import { getPlayers } from "@/lib/supabase/queries";

export default async function PlantillaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, players] = await Promise.all([getTranslations("players"), getPlayers()]);

  return (
    <div>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {players.length === 0 ? (
          <EmptyState message={t("empty")} />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {players.map((player, index) => (
              <RevealOnScroll key={player.id} delay={(index % 4) * 0.08}>
                <PlayerCard player={player} locale={locale} />
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
