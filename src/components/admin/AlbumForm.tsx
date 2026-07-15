"use client";

import ImageUploadField from "@/components/admin/ImageUploadField";
import FormActions from "@/components/admin/FormActions";
import { inputClass, labelClass, fieldWrapperClass } from "@/components/admin/form-styles";
import type { GalleryAlbum } from "@/lib/supabase/types";

export default function AlbumForm({
  action,
  album,
}: {
  action: (formData: FormData) => Promise<void>;
  album?: GalleryAlbum | null;
}) {
  return (
    <form action={action} className="flex max-w-2xl flex-col gap-4">
      <div className={fieldWrapperClass}>
        <label htmlFor="title" className={labelClass}>
          Título del álbum
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={album?.title ?? ""}
          className={inputClass}
        />
      </div>

      <div className={fieldWrapperClass}>
        <label htmlFor="album_date" className={labelClass}>
          Fecha
        </label>
        <input
          id="album_date"
          name="album_date"
          type="date"
          defaultValue={album?.album_date ?? ""}
          className={inputClass}
        />
      </div>

      <ImageUploadField
        name="cover_image_url"
        label="Imagen de portada"
        folder="gallery-covers"
        defaultValue={album?.cover_image_url}
      />

      <FormActions cancelHref="/admin/galeria" />
    </form>
  );
}
