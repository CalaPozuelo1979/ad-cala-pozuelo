import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import { getGalleryAlbum, getGalleryImages } from "@/lib/supabase/queries";
import { formatDate } from "@/lib/i18n-utils";

export default async function AlbumPage({
  params,
}: {
  params: Promise<{ locale: string; albumId: string }>;
}) {
  const { locale, albumId } = await params;
  const album = await getGalleryAlbum(albumId);

  if (!album) {
    notFound();
  }

  const [t, images] = await Promise.all([
    getTranslations("gallery"),
    getGalleryImages(album.id),
  ]);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <Link href="/galeria" className="text-sm font-medium text-red-300 hover:text-red-200 hover:underline">
          ← {t("back")}
        </Link>
      </div>
      <PageHeader
        title={album.title}
        subtitle={album.album_date ? formatDate(album.album_date, locale) : undefined}
      />
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {images.length === 0 ? (
          <EmptyState message={t("emptyAlbum")} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((image) => (
              <div
                key={image.id}
                className="relative aspect-square overflow-hidden rounded-lg bg-neutral-100"
              >
                <Image
                  src={image.image_url}
                  alt={image.caption ?? album.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
