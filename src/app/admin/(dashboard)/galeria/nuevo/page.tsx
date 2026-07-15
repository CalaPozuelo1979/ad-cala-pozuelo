import AlbumForm from "@/components/admin/AlbumForm";
import { createAlbum } from "../actions";

export default function NuevoAlbumPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Nuevo álbum</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Después de crear el álbum podrás añadir fotos individuales.
      </p>
      <div className="mt-6">
        <AlbumForm action={createAlbum} />
      </div>
    </div>
  );
}
