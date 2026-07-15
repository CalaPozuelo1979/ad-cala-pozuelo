import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import NewsCard from "@/components/NewsCard";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import { getAllNews } from "@/lib/supabase/queries";

export default async function NoticiasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, news] = await Promise.all([getTranslations("news"), getAllNews()]);

  return (
    <div>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {news.length === 0 ? (
          <EmptyState message={t("empty")} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item, index) => (
              <RevealOnScroll key={item.id} delay={(index % 3) * 0.1}>
                <NewsCard news={item} locale={locale} />
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
