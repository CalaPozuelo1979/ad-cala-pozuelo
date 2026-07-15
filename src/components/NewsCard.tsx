import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { localizedField, formatDate } from "@/lib/i18n-utils";
import type { News } from "@/lib/supabase/types";

export default function NewsCard({ news, locale }: { news: News; locale: string }) {
  const title = localizedField(news, "title", locale);
  const excerpt = localizedField(news, "excerpt", locale);

  return (
    <Link
      href={`/noticias/${news.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
        {news.cover_image_url ? (
          <Image
            src={news.cover_image_url}
            alt={title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-300">
            A.D. Cala Pozuelo
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {news.category && (
          <span className="w-fit rounded-full bg-club-red/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-club-red">
            {news.category}
          </span>
        )}
        <h3 className="text-lg font-semibold text-club-navy group-hover:underline">
          {title}
        </h3>
        {news.published_at && (
          <p className="text-xs text-neutral-500">{formatDate(news.published_at, locale)}</p>
        )}
        {excerpt && <p className="line-clamp-2 text-sm text-neutral-600">{excerpt}</p>}
      </div>
    </Link>
  );
}
