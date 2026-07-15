import Link from "next/link";
import { getAllNewsAdmin } from "@/lib/supabase/admin-queries";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteNews } from "./actions";

export default async function AdminNoticiasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const allNews = await getAllNewsAdmin();
  const news = q
    ? allNews.filter((n) => n.title.toLowerCase().includes(q.toLowerCase()))
    : allNews;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-club-navy">Noticias</h1>
        <Link
          href="/admin/noticias/nueva"
          className="flex min-h-[44px] items-center justify-center rounded-md bg-club-navy px-4 text-sm font-semibold text-white hover:opacity-90"
        >
          + Nuevo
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
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-3 font-semibold">Título</th>
              <th className="px-4 py-3 font-semibold">Categoría</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="px-4 py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {news.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-neutral-500">
                  No hay noticias que coincidan.
                </td>
              </tr>
            ) : (
              news.map((item) => (
                <tr key={item.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                  <td className="px-4 py-3 font-medium text-club-navy">{item.title}</td>
                  <td className="px-4 py-3 text-neutral-600">{item.category ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        item.published
                          ? "bg-green-100 text-green-700"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {item.published ? "Publicada" : "Borrador"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/noticias/${item.id}`}
                        className="min-h-[36px] rounded-md px-3 py-1 text-xs font-medium text-club-navy hover:bg-club-navy/10"
                      >
                        Editar
                      </Link>
                      <DeleteButton action={deleteNews.bind(null, item.id)} />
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
