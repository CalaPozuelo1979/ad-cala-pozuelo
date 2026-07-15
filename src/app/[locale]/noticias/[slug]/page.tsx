import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import NewsCard from "@/components/NewsCard";
import { getNewsBySlug, getRelatedNews } from "@/lib/supabase/queries";
import { localizedField, formatDate } from "@/lib/i18n-utils";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) {
    notFound();
  }

  const [t, related] = await Promise.all([
    getTranslations("news"),
    getRelatedNews(news.id),
  ]);

  const title = localizedField(news, "title", locale);
  const content = localizedField(news, "content", locale);

  return (
    <article>
      <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 lg:px-8">
        <Link
          href="/noticias"
          className="text-sm font-medium text-red-300 hover:text-red-200 hover:underline"
        >
          ← {t("back")}
        </Link>
      </div>

      <div className="mx-auto mt-6 max-w-3xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          {news.cover_image_url && (
            <div className="relative aspect-[16/9] w-full bg-neutral-100">
              <Image
                src={news.cover_image_url}
                alt={title}
                fill
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          )}
          <div className="p-6 sm:p-8">
            {news.category && (
              <span className="w-fit rounded-full bg-club-red/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-club-red">
                {news.category}
              </span>
            )}
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-club-navy sm:text-4xl">
              {title}
            </h1>
            {news.published_at && (
              <p className="mt-2 text-sm text-neutral-500">
                {formatDate(news.published_at, locale)}
              </p>
            )}
            <div className="prose prose-neutral mt-6 max-w-none whitespace-pre-wrap text-neutral-800">
              {content}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-xl font-semibold text-white">{t("related")}</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <NewsCard key={item.id} news={item} locale={locale} />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
