import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import { getGalleryAlbums } from "@/lib/supabase/queries";
import { formatDate } from "@/lib/i18n-utils";

export default async function GaleriaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, albums] = await Promise.all([getTranslations("gallery"), getGalleryAlbums()]);

  return (
    <div>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {albums.length === 0 ? (
          <EmptyState message={t("empty")} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album) => (
              <Link
                key={album.id}
                href={`/galeria/${album.id}`}
                className="group overflow-hidden rounded-xl border border-neutral-200 bg-white"
              >
                <div className="relative aspect-[4/3] w-full bg-neutral-100">
                  {album.cover_image_url ? (
                    <Image
                      src={album.cover_image_url}
                      alt={album.title}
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
                <div className="p-4">
                  <h3 className="font-semibold text-club-navy group-hover:underline">
                    {album.title}
                  </h3>
                  {album.album_date && (
                    <p className="text-sm text-neutral-500">
                      {formatDate(album.album_date, locale)}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
