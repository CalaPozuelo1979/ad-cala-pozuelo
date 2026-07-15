import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import NewsCard from "@/components/NewsCard";
import MatchRow from "@/components/MatchRow";
import PlayerCard from "@/components/PlayerCard";
import EmptyState from "@/components/EmptyState";
import FadeIn from "@/components/motion/FadeIn";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import AnimatedCounter from "@/components/motion/AnimatedCounter";
import {
  getLatestNews,
  getNextMatch,
  getPlayers,
  getSponsors,
} from "@/lib/supabase/queries";

const CLUB_FOUNDED_YEAR = 1979;
const FIRST_TEAM_PREVIEW_SIZE = 4;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, news, nextMatch, players, sponsors] = await Promise.all([
    getTranslations("home"),
    getLatestNews(3),
    getNextMatch(),
    getPlayers(),
    getSponsors(),
  ]);
  const yearsOfHistory = new Date().getFullYear() - CLUB_FOUNDED_YEAR;

  return (
    <div>
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6 lg:px-8">
        <FadeIn scale={0.92} duration={0.5}>
          <video
            src="/videos/escudo-cala-pozuelo.mp4"
            poster="/images/escudo-cala-pozuelo.png"
            aria-label="Escudo animado de la A.D. Cala Pozuelo"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-64 rounded-2xl border border-white/10 shadow-lg sm:w-80"
          />
        </FadeIn>
        <FadeIn y={16} duration={0.5}>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t("title")}
          </h1>
        </FadeIn>
        <p className="max-w-xl text-base text-neutral-300 sm:text-lg">{t("subtitle")}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <RevealOnScroll className="grid grid-cols-1 gap-6 rounded-2xl border border-neutral-200 bg-white px-6 py-8 text-center sm:grid-cols-3">
          <div>
            <AnimatedCounter
              value={yearsOfHistory}
              suffix={t("milestones.yearsSuffix")}
              className="block text-4xl font-bold text-club-navy sm:text-5xl"
            />
            <p className="mt-2 text-sm text-neutral-600">{t("milestones.yearsLabel")}</p>
          </div>
          <div>
            <span className="block text-4xl font-bold text-club-navy sm:text-5xl">
              {t("milestones.categoryValue")}
            </span>
            <p className="mt-2 text-sm text-neutral-600">{t("milestones.categoryLabel")}</p>
          </div>
          <div>
            <AnimatedCounter
              value={players.length}
              className="block text-4xl font-bold text-club-navy sm:text-5xl"
            />
            <p className="mt-2 text-sm text-neutral-600">{t("milestones.playersLabel")}</p>
          </div>
        </RevealOnScroll>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">{t("latestNews")}</h2>
          <Link
            href="/noticias"
            className="text-sm font-medium text-red-300 hover:text-red-200 hover:underline"
          >
            {t("viewAll")}
          </Link>
        </div>
        {news.length === 0 ? (
          <EmptyState message={t("noNews")} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item, index) => (
              <RevealOnScroll key={item.id} delay={index * 0.1}>
                <NewsCard news={item} locale={locale} />
              </RevealOnScroll>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-xl font-semibold text-white">{t("nextMatch")}</h2>
        {nextMatch ? (
          <MatchRow match={nextMatch} locale={locale} />
        ) : (
          <EmptyState message={t("noUpcoming")} />
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">{t("firstTeam")}</h2>
          <Link
            href="/plantilla"
            className="text-sm font-medium text-red-300 hover:text-red-200 hover:underline"
          >
            {t("viewFullSquad")}
          </Link>
        </div>
        <p className="mb-6 max-w-2xl text-sm text-neutral-300">{t("firstTeamDescription")}</p>
        {players.length === 0 ? (
          <EmptyState message={t("noPlayers")} />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {players.slice(0, FIRST_TEAM_PREVIEW_SIZE).map((player, index) => (
              <RevealOnScroll key={player.id} delay={index * 0.08}>
                <PlayerCard player={player} locale={locale} />
              </RevealOnScroll>
            ))}
          </div>
        )}
      </section>

      {sponsors.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-xl font-semibold text-white">{t("sponsors")}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {sponsors.map((sponsor) =>
              sponsor.logo_url ? (
                <a
                  key={sponsor.id}
                  href={sponsor.website_url ?? undefined}
                  target={sponsor.website_url ? "_blank" : undefined}
                  rel={sponsor.website_url ? "noopener noreferrer" : undefined}
                  className="flex h-20 items-center justify-center rounded-lg border border-neutral-200 bg-white px-4"
                >
                  <Image
                    src={sponsor.logo_url}
                    alt={sponsor.name}
                    width={120}
                    height={60}
                    className="h-12 w-auto object-contain grayscale transition hover:grayscale-0"
                  />
                </a>
              ) : null,
            )}
          </div>
        </section>
      )}
    </div>
  );
}
