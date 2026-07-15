import Image from "next/image";
import { notFound } from "next/navigation";
import AlbumForm from "@/components/admin/AlbumForm";
import AddImageForm from "@/components/admin/AddImageForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { getAlbumByIdAdmin } from "@/lib/supabase/admin-queries";
import { getGalleryImages } from "@/lib/supabase/queries";
import { updateAlbum, addImage, deleteImage } from "../actions";

export default async function EditarAlbumPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const album = await getAlbumByIdAdmin(id);

  if (!album) {
    notFound();
  }

  const images = await getGalleryImages(id);

  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Editar álbum</h1>
      <div className="mt-6">
        <AlbumForm action={updateAlbum.bind(null, id)} album={album} />
      </div>

      <div className="mt-10 max-w-2xl">
        <h2 className="text-lg font-semibold text-club-navy">Fotos del álbum</h2>

        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((image) => (
            <div key={image.id} className="relative">
              <div className="relative aspect-square overflow-hidden rounded-md bg-neutral-100">
                <Image src={image.image_url} alt={image.caption ?? ""} fill className="object-cover" />
              </div>
              <div className="mt-1 flex justify-center">
                <DeleteButton
                  action={deleteImage.bind(null, id, image.id)}
                  confirmMessage="¿Eliminar foto?"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <AddImageForm action={addImage.bind(null, id)} />
        </div>
      </div>
    </div>
  );
}
