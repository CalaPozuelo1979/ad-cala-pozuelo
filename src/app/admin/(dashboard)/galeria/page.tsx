import Link from "next/link";
import { getAllAlbumsAdmin } from "@/lib/supabase/admin-queries";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteAlbum } from "./actions";

export default async function AdminGaleriaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const allAlbums = await getAllAlbumsAdmin();
  const albums = q
    ? allAlbums.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()))
    : allAlbums;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-club-navy">Galería</h1>
        <Link
          href="/admin/galeria/nuevo"
          className="flex min-h-[44px] items-center justify-center rounded-md bg-club-navy px-4 text-sm font-semibold text-white hover:opacity-90"
        >
          + Nuevo álbum
        </Link>
      </div>

      <form method="GET" className="mt-4">
        <input
          type="search"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Buscar por título…"
          className="min-h-[44px] w-full max-w-sm rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-club-navy focus:outline-none focus:ring-1 focus:ring-club-navy"
        />
      </form>

      <div className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-3 font-semibold">Título</th>
              <th className="px-4 py-3 font-semibold">Fecha</th>
              <th className="px-4 py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {albums.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-neutral-500">
                  No hay álbumes que coincidan.
                </td>
              </tr>
            ) : (
              albums.map((album) => (
                <tr key={album.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                  <td className="px-4 py-3 font-medium text-club-navy">{album.title}</td>
                  <td className="px-4 py-3 text-neutral-600">
                    {album.album_date
                      ? new Date(album.album_date).toLocaleDateString("es-ES")
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/galeria/${album.id}`}
                        className="min-h-[36px] rounded-md px-3 py-1 text-xs font-medium text-club-navy hover:bg-club-navy/10"
                      >
                        Editar / Fotos
                      </Link>
                      <DeleteButton action={deleteAlbum.bind(null, album.id)} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
